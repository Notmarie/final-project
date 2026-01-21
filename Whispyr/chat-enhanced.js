// Enhanced Chat Features
document.addEventListener('DOMContentLoaded', function() {
    // Chat elements
    const chatMessages = document.querySelector('.chat-messages');
    const messageInput = document.querySelector('.message-input');
    const sendButton = document.querySelector('.send-btn');
    
    // Current user
    const currentUser = {
        name: 'You',
        avatar: 'https://via.placeholder.com/40',
        id: 'user-1'
    };
    
    // Demo users
    const demoUsers = [
        { name: 'Alex Morgan', avatar: 'https://via.placeholder.com/40', id: 'user-2' },
        { name: 'Sarah Johnson', avatar: 'https://via.placeholder.com/40', id: 'user-3' },
        { name: 'Mike Chen', avatar: 'https://via.placeholder.com/40', id: 'user-4' }
    ];
    
    // Add message to chat
    function addMessage(user, text, isAI = false) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message');
        
        if (isAI) messageElement.classList.add('ai-flagged');
        if (user.id === currentUser.id) messageElement.classList.add('own-message');
        
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageElement.innerHTML = `
            <img src="${user.avatar}" alt="User Avatar" class="avatar">
            <div class="message-content">
                <div class="message-header">
                    <span class="message-author">${user.name}</span>
                    <span class="message-time">${timestamp}</span>
                </div>
                <p class="message-text">${text}</p>
                <div class="message-actions">
                    <button class="reaction-btn"><i class="far fa-smile"></i></button>
                    <button class="reply-btn"><i class="fas fa-reply"></i></button>
                    ${isAI ? '<span class="ai-flag" title="Flagged by AI Moderation"><i class="fas fa-robot"></i></span>' : ''}
                </div>
                <div class="reactions-container"></div>
            </div>
        `;
        
        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Add reaction functionality
        const reactionBtn = messageElement.querySelector('.reaction-btn');
        reactionBtn.addEventListener('click', function() {
            addReaction(messageElement, '👍');
        });
        
        return messageElement;
    }
    
    // Add reaction to message
    function addReaction(messageElement, emoji) {
        const reactionsContainer = messageElement.querySelector('.reactions-container');
        
        // Create new reaction
        const reaction = document.createElement('div');
        reaction.classList.add('reaction', 'reaction-added');
        reaction.innerHTML = `
            <span class="reaction-emoji">${emoji}</span>
            <span class="reaction-count">1</span>
        `;
        
        reactionsContainer.appendChild(reaction);
        
        setTimeout(() => {
            reaction.classList.remove('reaction-added');
        }, 500);
    }
    
    // Send message
    function sendMessage() {
        const text = messageInput.value.trim();
        if (text) {
            // Add user message
            addMessage(currentUser, text);
            
            // Clear input
            messageInput.value = '';
            
            // Simulate response
            setTimeout(() => {
                const randomUser = demoUsers[Math.floor(Math.random() * demoUsers.length)];
                const shouldFlag = text.toLowerCase().includes('hate') || text.toLowerCase().includes('stupid');
                
                let responseText = 'Thanks for your message! The sapphire chat community is growing every day.';
                addMessage(randomUser, responseText, shouldFlag);
            }, 1000);
        }
    }
    
    // Event listeners
    if (sendButton) {
        sendButton.addEventListener('click', sendMessage);
    }
    
    if (messageInput) {
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Initialize with demo messages
    setTimeout(() => {
        addMessage(demoUsers[0], 'Welcome to the Sapphire Chat Community!');
        setTimeout(() => {
            addMessage(demoUsers[1], 'Check out the new settings panel for customization options.');
        }, 1000);
    }, 500);
});