// Chat Interface Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Chat Elements
    const chatContainer = document.querySelector('.chat-container');
    const messageInput = document.querySelector('.message-input');
    const sendButton = document.querySelector('.send-button');
    const channelList = document.querySelector('.channel-list');
    const recordButton = document.querySelector('.record-button');
    const emojiButton = document.querySelector('.emoji-button');
    
    // Demo Messages
    const demoMessages = [
        { user: 'Sarah', message: 'Has anyone tried the new screen recording feature?', time: '10:23' },
        { user: 'Mike', message: 'Yes! It works great for sharing quick tutorials.', time: '10:25' },
        { user: 'AI Moderator', message: 'Reminder: Please keep discussions focused on the topic.', time: '10:26', isAI: true }
    ];
    
    // Initialize Chat
    function initChat() {
        // Load demo messages
        if (chatContainer) {
            demoMessages.forEach(msg => {
                addMessageToChat(msg.user, msg.message, msg.time, msg.isAI);
            });
        }
        
        // Set up event listeners
        if (sendButton && messageInput) {
            sendButton.addEventListener('click', sendMessage);
            messageInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                }
            });
        }
        
        // Channel switching
        if (channelList) {
            const channels = channelList.querySelectorAll('.channel');
            channels.forEach(channel => {
                channel.addEventListener('click', function() {
                    // Remove active class from all channels
                    channels.forEach(c => c.classList.remove('active'));
                    // Add active class to clicked channel
                    this.classList.add('active');
                    
                    // Update channel title
                    const channelTitle = document.querySelector('.chat-header h2');
                    if (channelTitle) {
                        channelTitle.textContent = this.querySelector('.channel-name').textContent;
                    }
                    
                    // Clear chat and load channel-specific messages
                    if (chatContainer) {
                        chatContainer.innerHTML = '';
                        // Add welcome message for the channel
                        addMessageToChat(
                            'System', 
                            `Welcome to the ${this.querySelector('.channel-name').textContent} channel!`, 
                            getCurrentTime(),
                            true
                        );
                    }
                });
            });
        }
        
        // Screen recording simulation
        if (recordButton) {
            recordButton.addEventListener('click', toggleRecording);
        }
        
        // Emoji picker
        if (emojiButton) {
            emojiButton.addEventListener('click', toggleEmojiPicker);
        }
    }
    
    // Add message to chat
    function addMessageToChat(username, message, time, isAI = false) {
        if (!chatContainer) return;
        
        const messageElement = document.createElement('div');
        messageElement.classList.add('message');
        if (isAI) messageElement.classList.add('ai-message');
        
        messageElement.innerHTML = `
            <div class="message-avatar">
                <img src="${isAI ? 'img/ai-avatar.svg' : 'img/user-avatar.svg'}" alt="${username} avatar">
            </div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-username">${username}</span>
                    <span class="message-time">${time}</span>
                </div>
                <div class="message-text">${message}</div>
                <div class="message-actions">
                    <button class="reaction-button" title="Add reaction">😊</button>
                    <button class="reply-button" title="Reply">↩️</button>
                    ${isAI ? '<span class="ai-badge" title="AI Moderated">AI</span>' : ''}
                </div>
            </div>
        `;
        
        chatContainer.appendChild(messageElement);
        
        // Add sapphire glow effect
        messageElement.classList.add('sapphire-glow');
        
        // Scroll to bottom
        chatContainer.scrollTop = chatContainer.scrollHeight;
        
        // Add reaction functionality
        const reactionButton = messageElement.querySelector('.reaction-button');
        if (reactionButton) {
            reactionButton.addEventListener('click', function() {
                toggleReaction(messageElement);
            });
        }
    }
    
    // Send message
    function sendMessage() {
        if (!messageInput || !messageInput.value.trim()) return;
        
        const messageText = messageInput.value.trim();
        addMessageToChat('You', messageText, getCurrentTime());
        
        // Clear input
        messageInput.value = '';
        
        // Simulate AI response after a delay
        if (messageText.toLowerCase().includes('help') || messageText.toLowerCase().includes('?')) {
            setTimeout(() => {
                addMessageToChat(
                    'AI Assistant', 
                    'How can I help you today? You can ask about our features or how to use the screen recording.', 
                    getCurrentTime(),
                    true
                );
            }, 1000);
        }
    }
    
    // Toggle recording
    function toggleRecording() {
        if (!recordButton) return;
        
        recordButton.classList.toggle('recording');
        
        if (recordButton.classList.contains('recording')) {
            recordButton.innerHTML = '<span class="recording-icon"></span> Stop Recording';
            
            // Add recording notification
            const notification = document.createElement('div');
            notification.classList.add('recording-notification');
            notification.innerHTML = 'Screen Recording in Progress...';
            document.body.appendChild(notification);
            
            // Add recording timer
            const timer = document.createElement('div');
            timer.classList.add('recording-timer');
            timer.innerHTML = '00:00';
            document.body.appendChild(timer);
            
            // Update timer
            let seconds = 0;
            window.recordingInterval = setInterval(() => {
                seconds++;
                const minutes = Math.floor(seconds / 60);
                const remainingSeconds = seconds % 60;
                timer.innerHTML = `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
            }, 1000);
        } else {
            recordButton.innerHTML = '<span class="record-icon"></span> Record Screen';
            
            // Remove recording notification and timer
            const notification = document.querySelector('.recording-notification');
            const timer = document.querySelector('.recording-timer');
            if (notification) notification.remove();
            if (timer) timer.remove();
            
            // Clear interval
            if (window.recordingInterval) {
                clearInterval(window.recordingInterval);
            }
            
            // Simulate recording completion
            setTimeout(() => {
                addMessageToChat(
                    'You', 
                    '<div class="recording-preview">Screen Recording <span class="play-icon">▶️</span></div>', 
                    getCurrentTime()
                );
            }, 500);
        }
    }
    
    // Toggle emoji picker
    function toggleEmojiPicker() {
        const emojiPicker = document.querySelector('.emoji-picker');
        
        if (emojiPicker) {
            emojiPicker.remove();
        } else {
            const newEmojiPicker = document.createElement('div');
            newEmojiPicker.classList.add('emoji-picker');
            
            // Common emojis
            const emojis = ['😊', '👍', '❤️', '🎉', '🔥', '😂', '🤔', '👏', '✨', '🙌'];
            
            emojis.forEach(emoji => {
                const emojiButton = document.createElement('button');
                emojiButton.classList.add('emoji');
                emojiButton.textContent = emoji;
                emojiButton.addEventListener('click', function() {
                    insertEmoji(emoji);
                    newEmojiPicker.remove();
                });
                newEmojiPicker.appendChild(emojiButton);
            });
            
            // Position picker
            if (emojiButton) {
                const rect = emojiButton.getBoundingClientRect();
                newEmojiPicker.style.top = `${rect.bottom + window.scrollY}px`;
                newEmojiPicker.style.left = `${rect.left + window.scrollX}px`;
                document.body.appendChild(newEmojiPicker);
            }
        }
    }
    
    // Insert emoji into message input
    function insertEmoji(emoji) {
        if (!messageInput) return;
        
        const cursorPos = messageInput.selectionStart;
        const textBefore = messageInput.value.substring(0, cursorPos);
        const textAfter = messageInput.value.substring(cursorPos);
        
        messageInput.value = textBefore + emoji + textAfter;
        messageInput.focus();
        messageInput.selectionStart = cursorPos + emoji.length;
        messageInput.selectionEnd = cursorPos + emoji.length;
    }
    
    // Toggle reaction on message
    function toggleReaction(messageElement) {
        if (!messageElement) return;
        
        let reactionContainer = messageElement.querySelector('.message-reactions');
        
        if (!reactionContainer) {
            reactionContainer = document.createElement('div');
            reactionContainer.classList.add('message-reactions');
            messageElement.querySelector('.message-content').appendChild(reactionContainer);
        }
        
        // Toggle thumbs up reaction
        const reaction = document.createElement('span');
        reaction.classList.add('reaction');
        reaction.innerHTML = '👍 1';
        reaction.addEventListener('click', function() {
            this.remove();
        });
        
        reactionContainer.appendChild(reaction);
    }
    
    // Get current time in HH:MM format
    function getCurrentTime() {
        const now = new Date();
        return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    }
    
    // Initialize chat when DOM is loaded
    initChat();
});