# Coin Dice - Customizable Coin Flip Application

A modern, interactive web application that allows you to flip a virtual coin with customizable sides. Perfect for decision-making, games, or just for fun!

## Features

### 🪙 **Interactive Coin Flip**
- Realistic 3D coin flip animation
- Smooth transitions and visual feedback
- Random result generation
- Keyboard shortcut support (Press SPACE to flip)

### 🎨 **Customizable Sides**
- Change the text on both sides of the coin
- Default sides: "HEAD" and "TAIL"
- Real-time updates when you customize
- Input validation to ensure both sides have text

### 📊 **Flip History**
- Track all your coin flips with timestamps
- Persistent storage (saved in browser localStorage)
- Clear history functionality
- Maximum 50 history items stored

### 🎯 **Modern UI/UX**
- Responsive design that works on all devices
- Beautiful gradient backgrounds
- Smooth animations and hover effects
- Font Awesome icons for better visual appeal
- Mobile-friendly interface

## How to Use

### Basic Usage
1. **Flip the Coin**: Click the "Flip Coin" button or press the SPACE key
2. **View Results**: The result will be displayed below the coin
3. **Check History**: All flips are automatically saved in the history section

### Customizing the Coin
1. **Enter Custom Text**: Use the input fields in the "Customize Your Coin" section
2. **Front Side**: Enter text for the front of the coin
3. **Back Side**: Enter text for the back of the coin
4. **Update**: Click "Update Coin" to apply your changes
5. **Start Flipping**: Your custom coin is ready to use!

### Managing History
- **View History**: All flips are listed with timestamps
- **Clear History**: Click "Clear History" to remove all saved flips
- **Automatic Storage**: History is automatically saved in your browser

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Class-based architecture with modern features
- **Font Awesome**: Icons for better user experience
- **Google Fonts**: Poppins font family for modern typography

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

### Local Storage
The application uses browser localStorage to persist:
- Flip history (up to 50 items)
- Custom coin settings

## File Structure

```
coindice/
├── index.html          # Main HTML file
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript functionality
└── README.md          # This documentation
```

## Getting Started

1. **Download/Clone** the project files
2. **Open** `index.html` in your web browser
3. **Start Flipping**! The application works immediately

No server setup required - this is a pure client-side application!

## Features in Detail

### Animation System
- 3D coin flip animation using CSS transforms
- Smooth rotation effects
- Visual feedback on button interactions
- Pulse animation for results

### Responsive Design
- Desktop: Full-featured layout with side-by-side sections
- Tablet: Optimized layout for medium screens
- Mobile: Single-column layout with touch-friendly buttons

### Accessibility
- Keyboard navigation support
- Clear visual feedback
- Semantic HTML structure
- High contrast colors for readability

## Customization Examples

Instead of HEAD/TAIL, you could use:
- **YES/NO** for quick decisions
- **PIZZA/BURGER** for food choices
- **MOVIE/GAME** for entertainment decisions
- **STUDY/PLAY** for productivity choices
- **ANY/ANY** for your creative ideas!

## Browser Requirements

- JavaScript enabled
- CSS3 support
- LocalStorage support (for history feature)

## License

This project is open source and available under the MIT License.

---

**Enjoy flipping your custom coin! 🪙✨** 