# A Question for You ❤️

A romantic, interactive proposal website with beautiful illustrations, smooth animations, romantic music, and a heartfelt journey through memories.

## Features

- **Scene 1**: Interactive envelope with a handwritten love letter that types out
- **Scene 2**: Memory gallery showcasing special moments with beautiful illustrations
- **Scene 3**: The proposal moment with animated couple illustration, beating heart, and ring box
- **Scene 4**: Celebration with confetti hearts, countdown timer, and replay option
- **Background**: Floating hearts, subtle particles, and romantic color palette
- **Music**: Background romantic melody (Web Audio API fallback)
- **Fully responsive**: Works beautifully on mobile and desktop
- **Accessible**: Keyboard navigation, reduced motion support, semantic HTML

## Live Demo

Visit: https://yourusername.github.io/proposal-website/

## Local Development

Simply open `index.html` in a browser, or serve with a local server:

```bash
npx serve .
# or
python -m http.server 8000
```

## Customization

Edit `script.js` CONFIG object to personalize:
- `senderName` / `recipientName`
- `memories` array (add your own memories with dates, titles, descriptions)
- `letterText` - your personal love letter
- `proposalTitle` / `proposalMessage`
- `celebrationTitle` / `celebrationMessage`

## Tech Stack

- Vanilla HTML, CSS, JavaScript (ES6+)
- Google Fonts: Playfair Display + DM Sans
- SVG illustrations (no external images needed)
- Web Audio API for music
- Canvas for particle effects
- CSS animations & transitions

## Deployment

Push to GitHub and enable GitHub Pages in repository settings (Source: Deploy from main branch).

---

Made with love 💕