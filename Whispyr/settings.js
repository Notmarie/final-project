// User Settings Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Settings Elements
    const settingsButton = document.querySelector('.settings-btn');
    const themeToggle = document.querySelector('.theme-toggle');
    
    // Create Settings Panel
    function createSettingsPanel() {
        // Create panel if it doesn't exist
        if (!document.querySelector('.settings-panel')) {
            const settingsPanel = document.createElement('div');
            settingsPanel.classList.add('settings-panel');
            
            settingsPanel.innerHTML = `
                <div class="settings-header">
                    <h3>User Settings</h3>
                    <button class="close-settings"><i class="fas fa-times"></i></button>
                </div>
                <div class="settings-content">
                    <div class="settings-section">
                        <h4>Appearance</h4>
                        <div class="setting-item">
                            <span>Theme</span>
                            <div class="theme-selector">
                                <button class="theme-option dark active" data-theme="dark">Dark</button>
                                <button class="theme-option light" data-theme="light">Light</button>
                            </div>
                        </div>
                        <div class="setting-item">
                            <span>Chat Bubble Style</span>
                            <select class="bubble-style-select">
                                <option value="rounded">Rounded</option>
                                <option value="angular">Angular</option>
                                <option value="gem">Gem-shaped</option>
                            </select>
                        </div>
                        <div class="setting-item">
                            <span>Animation Intensity</span>
                            <div class="slider-container">
                                <input type="range" min="0" max="100" value="70" class="slider" id="animationSlider">
                                <span class="slider-value">70%</span>
                            </div>
                        </div>
                    </div>
                    <div class="settings-section">
                        <h4>Notifications</h4>
                        <div class="setting-item">
                            <span>Message Notifications</span>
                            <label class="toggle">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="setting-item">
                            <span>Sound Effects</span>
                            <label class="toggle">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="setting-item">
                            <span>Mention Alerts</span>
                            <label class="toggle">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                    <div class="settings-section">
                        <h4>Privacy</h4>
                        <div class="setting-item">
                            <span>Online Status</span>
                            <select class="status-select">
                                <option value="online">Online</option>
                                <option value="away">Away</option>
                                <option value="busy">Busy</option>
                                <option value="invisible">Invisible</option>
                            </select>
                        </div>
                        <div class="setting-item">
                            <span>Read Receipts</span>
                            <label class="toggle">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
                <div class="settings-footer">
                    <button class="btn btn-primary save-settings">Save Changes</button>
                    <button class="btn btn-secondary reset-settings">Reset to Default</button>
                </div>
            `;
            
            document.body.appendChild(settingsPanel);
            
            // Add event listeners to settings panel
            const closeButton = settingsPanel.querySelector('.close-settings');
            closeButton.addEventListener('click', () => {
                settingsPanel.classList.remove('active');
            });
            
            // Theme options
            const themeOptions = settingsPanel.querySelectorAll('.theme-option');
            themeOptions.forEach(option => {
                option.addEventListener('click', function() {
                    // Remove active class from all options
                    themeOptions.forEach(opt => opt.classList.remove('active'));
                    
                    // Add active class to clicked option
                    this.classList.add('active');
                    
                    // Apply theme
                    const theme = this.getAttribute('data-theme');
                    if (theme === 'light') {
                        document.body.classList.remove('dark-theme');
                        document.body.classList.add('light-theme');
                        if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
                    } else {
                        document.body.classList.add('dark-theme');
                        document.body.classList.remove('light-theme');
                        if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
                    }
                    
                    // Save preference
                    localStorage.setItem('theme', theme);
                });
            });
            
            // Animation slider
            const animationSlider = settingsPanel.querySelector('#animationSlider');
            const sliderValue = settingsPanel.querySelector('.slider-value');
            
            if (animationSlider && sliderValue) {
                animationSlider.addEventListener('input', function() {
                    sliderValue.textContent = this.value + '%';
                    
                    // Apply animation intensity
                    document.documentElement.style.setProperty('--animation-intensity', this.value / 100);
                });
            }
            
            // Bubble style select
            const bubbleStyleSelect = settingsPanel.querySelector('.bubble-style-select');
            
            if (bubbleStyleSelect) {
                bubbleStyleSelect.addEventListener('change', function() {
                    // Remove all bubble style classes
                    document.body.classList.remove('bubble-rounded', 'bubble-angular', 'bubble-gem');
                    
                    // Add selected bubble style class
                    document.body.classList.add('bubble-' + this.value);
                    
                    // Save preference
                    localStorage.setItem('bubbleStyle', this.value);
                });
            }
            
            // Save settings button
            const saveButton = settingsPanel.querySelector('.save-settings');
            
            if (saveButton) {
                saveButton.addEventListener('click', function() {
                    // Save all settings to localStorage
                    const toggles = settingsPanel.querySelectorAll('.toggle input');
                    toggles.forEach(toggle => {
                        const settingName = toggle.closest('.setting-item').querySelector('span').textContent.toLowerCase().replace(/\s+/g, '_');
                        localStorage.setItem(settingName, toggle.checked);
                    });
                    
                    const selects = settingsPanel.querySelectorAll('select');
                    selects.forEach(select => {
                        const settingName = select.closest('.setting-item').querySelector('span').textContent.toLowerCase().replace(/\s+/g, '_');
                        localStorage.setItem(settingName, select.value);
                    });
                    
                    // Show saved notification
                    const notification = document.createElement('div');
                    notification.classList.add('notification');
                    notification.textContent = 'Settings saved successfully!';
                    document.body.appendChild(notification);
                    
                    // Remove notification after 3 seconds
                    setTimeout(() => {
                        notification.classList.add('fade-out');
                        setTimeout(() => {
                            notification.remove();
                        }, 500);
                    }, 3000);
                    
                    // Close settings panel
                    settingsPanel.classList.remove('active');
                });
            }
            
            // Reset settings button
            const resetButton = settingsPanel.querySelector('.reset-settings');
            
            if (resetButton) {
                resetButton.addEventListener('click', function() {
                    // Reset all settings to default
                    localStorage.removeItem('theme');
                    localStorage.removeItem('bubbleStyle');
                    localStorage.removeItem('animationIntensity');
                    
                    // Reset toggles
                    const toggles = settingsPanel.querySelectorAll('.toggle input');
                    toggles.forEach(toggle => {
                        toggle.checked = true;
                    });
                    
                    // Reset selects
                    const bubbleSelect = settingsPanel.querySelector('.bubble-style-select');
                    if (bubbleSelect) bubbleSelect.value = 'rounded';
                    
                    const statusSelect = settingsPanel.querySelector('.status-select');
                    if (statusSelect) statusSelect.value = 'online';
                    
                    // Reset slider
                    const slider = settingsPanel.querySelector('#animationSlider');
                    const sliderValueDisplay = settingsPanel.querySelector('.slider-value');
                    if (slider) {
                        slider.value = 70;
                        if (sliderValueDisplay) sliderValueDisplay.textContent = '70%';
                    }
                    
                    // Reset theme
                    document.body.classList.remove('light-theme');
                    if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
                    
                    // Reset bubble style
                    document.body.classList.remove('bubble-rounded', 'bubble-angular', 'bubble-gem');
                    document.body.classList.add('bubble-rounded');
                    
                    // Reset animation intensity
                    document.documentElement.style.setProperty('--animation-intensity', 0.7);
                    
                    // Show reset notification
                    const notification = document.createElement('div');
                    notification.classList.add('notification');
                    notification.textContent = 'Settings reset to default!';
                    document.body.appendChild(notification);
                    
                    // Remove notification after 3 seconds
                    setTimeout(() => {
                        notification.classList.add('fade-out');
                        setTimeout(() => {
                            notification.remove();
                        }, 500);
                    }, 3000);
                });
            }
        }
        
        // Toggle settings panel visibility
        const settingsPanel = document.querySelector('.settings-panel');
        settingsPanel.classList.toggle('active');
    }
    
    // Initialize settings
    function initSettings() {
        // Add event listener to settings button
        if (settingsButton) {
            settingsButton.addEventListener('click', createSettingsPanel);
        }
        
        // Load saved settings
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
            document.body.classList.remove('light-theme');
            if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else if (savedTheme === 'light') {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
        
        const savedBubbleStyle = localStorage.getItem('bubbleStyle');
        if (savedBubbleStyle) {
            document.body.classList.remove('bubble-rounded', 'bubble-angular', 'bubble-gem');
            document.body.classList.add('bubble-' + savedBubbleStyle);
        } else {
            document.body.classList.add('bubble-rounded');
        }
        
        const savedAnimationIntensity = localStorage.getItem('animationIntensity');
        if (savedAnimationIntensity) {
            document.documentElement.style.setProperty('--animation-intensity', savedAnimationIntensity);
        } else {
            document.documentElement.style.setProperty('--animation-intensity', 0.7);
        }
        
        // Initialize custom logo with transparent background
        initCustomLogo();
    }
    
    // Initialize custom logo
    function initCustomLogo() {
        const pixelatedLogo = document.querySelector('.pixelated-logo');
        if (pixelatedLogo) {
            // Set transparent background for the logo
            pixelatedLogo.style.backgroundColor = 'transparent';
            
            // Add custom logo class for additional styling
            pixelatedLogo.classList.add('custom-logo');
            
            // Add subtle animation to the logo
            pixelatedLogo.addEventListener('mouseover', function() {
                this.classList.add('logo-hover');
            });
            
            pixelatedLogo.addEventListener('mouseout', function() {
                this.classList.remove('logo-hover');
            });
        }
    }
    
    // Initialize settings when DOM is loaded
    initSettings();
});