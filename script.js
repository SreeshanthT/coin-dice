class CoinDice {
    constructor() {
        this.coin = document.getElementById('coin');
        this.flipBtn = document.getElementById('flipBtn');
        this.resultDiv = document.getElementById('result');
        this.frontText = document.getElementById('front-text');
        this.backText = document.getElementById('back-text');
        this.frontInput = document.getElementById('frontSide');
        this.backInput = document.getElementById('backSide');
        this.frontColorInput = document.getElementById('frontColor');
        this.backColorInput = document.getElementById('backColor');
        this.fontSizeSelect = document.getElementById('fontSize');
        this.updateBtn = document.getElementById('updateBtn');
        this.historyList = document.getElementById('historyList');
        this.clearBtn = document.getElementById('clearBtn');
        
        this.isFlipping = false;
        this.history = JSON.parse(localStorage.getItem('coinHistory')) || [];
        
        this.initializeEventListeners();
        this.loadHistory();
        this.validateColors();
    }
    
    initializeEventListeners() {
        this.flipBtn.addEventListener('click', () => this.flipCoin());
        this.updateBtn.addEventListener('click', () => this.updateCoin());
        this.clearBtn.addEventListener('click', () => this.clearHistory());
        
        // Add color change listeners
        this.frontColorInput.addEventListener('change', () => this.validateColors());
        this.backColorInput.addEventListener('change', () => this.validateColors());
        
        // Add keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' && !this.isFlipping) {
                e.preventDefault();
                this.flipCoin();
            }
        });
    }
    
    flipCoin() {
        if (this.isFlipping) return;
        
        this.isFlipping = true;
        this.flipBtn.disabled = true;
        this.resultDiv.textContent = '';
        
        // Generate random result
        const isFront = Math.random() < 0.5;
        const result = isFront ? this.frontText.textContent : this.backText.textContent;
        
        // Reset coin position
        this.coin.style.transform = 'rotateY(0deg)';
        
        // Add flipping animation
        this.coin.classList.add('flipping');
        
        // After animation completes, set the final position based on result
        setTimeout(() => {
            this.coin.classList.remove('flipping');
            
            // Set final position to show the correct side
            if (isFront) {
                this.coin.style.transform = 'rotateY(0deg)';
            } else {
                this.coin.style.transform = 'rotateY(180deg)';
            }
            
            this.isFlipping = false;
            this.flipBtn.disabled = false;
            
            // Show result
            this.resultDiv.textContent = `Result: ${result}`;
            this.resultDiv.style.display = 'block';
            
            // Add to history
            this.addToHistory(result);
            
            // Add some visual feedback
            this.resultDiv.style.animation = 'none';
            setTimeout(() => {
                this.resultDiv.style.animation = 'pulse 0.5s ease-in-out';
            }, 10);
        }, 1000);
    }
    
    validateColors() {
        const frontColor = this.frontColorInput.value;
        const backColor = this.backColorInput.value;
        
        if (frontColor === backColor) {
            // If colors are the same, change the back color to a different shade
            const frontHue = this.hexToHue(frontColor);
            const newHue = (frontHue + 180) % 360; // Opposite hue
            const newBackColor = this.hueToHex(newHue);
            this.backColorInput.value = newBackColor;
        }
    }
    
    hexToHue(hex) {
        const r = parseInt(hex.slice(1, 3), 16) / 255;
        const g = parseInt(hex.slice(3, 5), 16) / 255;
        const b = parseInt(hex.slice(5, 7), 16) / 255;
        
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h;
        
        if (max === min) {
            h = 0;
        } else {
            const d = max - min;
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }
        
        return h * 360;
    }
    
    hueToHex(hue) {
        const h = hue / 360;
        const s = 0.7;
        const l = 0.5;
        
        const c = (1 - Math.abs(2 * l - 1)) * s;
        const x = c * (1 - Math.abs((h * 6) % 2 - 1));
        const m = l - c / 2;
        
        let r, g, b;
        if (h < 1/6) {
            [r, g, b] = [c, x, 0];
        } else if (h < 2/6) {
            [r, g, b] = [x, c, 0];
        } else if (h < 3/6) {
            [r, g, b] = [0, c, x];
        } else if (h < 4/6) {
            [r, g, b] = [0, x, c];
        } else if (h < 5/6) {
            [r, g, b] = [x, 0, c];
        } else {
            [r, g, b] = [c, 0, x];
        }
        
        const toHex = (n) => {
            const hex = Math.round(n * 255).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        };
        
        return `#${toHex(r + m)}${toHex(g + m)}${toHex(b + m)}`;
    }
    
    updateCoin() {
        const frontValue = this.frontInput.value.trim();
        const backValue = this.backInput.value.trim();
        
        if (!frontValue || !backValue) {
            alert('Please enter text for both sides of the coin.');
            return;
        }
        
        // Validate colors
        this.validateColors();
        
        // Update the coin sides
        this.frontText.textContent = frontValue.toUpperCase();
        this.backText.textContent = backValue.toUpperCase();
        
        // Update colors
        const frontColor = this.frontColorInput.value;
        const backColor = this.backColorInput.value;
        
        // Update front side color
        const frontSide = this.coin.querySelector('.front');
        frontSide.style.background = `linear-gradient(135deg, ${frontColor}, ${this.adjustBrightness(frontColor, -20)})`;
        
        // Update back side color
        const backSide = this.coin.querySelector('.back');
        backSide.style.background = `linear-gradient(135deg, ${backColor}, ${this.adjustBrightness(backColor, -20)})`;
        
        // Update font size
        const fontSize = this.fontSizeSelect.value;
        this.frontText.style.fontSize = fontSize;
        this.backText.style.fontSize = fontSize;
        
        // Clear current result
        this.resultDiv.textContent = '';
        this.resultDiv.style.display = 'none';
        
        // Add success feedback
        this.updateBtn.textContent = 'Updated!';
        this.updateBtn.style.background = 'linear-gradient(135deg, #26de81, #20bf6b)';
        
        setTimeout(() => {
            this.updateBtn.innerHTML = '<i class="fas fa-edit"></i> Update Coin';
            this.updateBtn.style.background = 'linear-gradient(135deg, #26de81, #20bf6b)';
        }, 2000);
    }
    
    adjustBrightness(hex, percent) {
        const num = parseInt(hex.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) + amt;
        const G = (num >> 8 & 0x00FF) + amt;
        const B = (num & 0x0000FF) + amt;
        return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
            (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
            (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
    }
    
    addToHistory(result) {
        const timestamp = new Date().toLocaleTimeString();
        const historyItem = {
            result: result,
            timestamp: timestamp,
            id: Date.now()
        };
        
        this.history.unshift(historyItem);
        
        // Keep only last 50 items
        if (this.history.length > 50) {
            this.history = this.history.slice(0, 50);
        }
        
        localStorage.setItem('coinHistory', JSON.stringify(this.history));
        this.loadHistory();
    }
    
    loadHistory() {
        if (this.history.length === 0) {
            this.historyList.innerHTML = '<p class="no-history">No flips yet. Try flipping the coin!</p>';
            return;
        }
        
        this.historyList.innerHTML = '';
        
        this.history.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <span class="result-text">${item.result}</span>
                <span class="timestamp">${item.timestamp}</span>
            `;
            this.historyList.appendChild(historyItem);
        });
    }
    
    clearHistory() {
        if (confirm('Are you sure you want to clear all flip history?')) {
            this.history = [];
            localStorage.removeItem('coinHistory');
            this.loadHistory();
        }
    }
}

// Add some additional CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .result {
        animation: none;
    }
`;
document.head.appendChild(style);

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new CoinDice();
    
    // Add some helpful instructions
    const instructions = document.createElement('div');
    instructions.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: rgba(255,255,255,0.9);
        padding: 10px 15px;
        border-radius: 20px;
        font-size: 0.9rem;
        color: #666;
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        z-index: 1000;
    `;
    instructions.textContent = 'Press SPACE to flip!';
    document.body.appendChild(instructions);
    
    // Hide instructions after 5 seconds
    setTimeout(() => {
        instructions.style.opacity = '0';
        instructions.style.transition = 'opacity 1s ease';
        setTimeout(() => instructions.remove(), 1000);
    }, 5000);
}); 