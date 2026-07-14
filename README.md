# Essay Portfolio

A modern portfolio website for publishing essays and articles on topics like geopolitics and economics. Built with Next.js, React, and Bootstrap.

## Features

- 📚 **Multiple Categories**: Browse essays by category (Geopolitics, Economics)
- 🎨 **Beautiful UI**: Bootstrap-styled responsive design
- 📱 **Mobile Responsive**: Works seamlessly on all devices
- ⚡ **Static Generation**: Fast, optimized for GitHub Pages
- 🔗 **Easy Navigation**: Intuitive category tabs and article links

## Project Structure

```
portfolio/
├── data/
│   └── articles.json          # All articles data
├── pages/
│   ├── index.js              # Home page
│   ├── geopolitics.js        # Geopolitics category page
│   ├── economics.js          # Economics category page
│   ├── articles/
│   │   └── [id].js          # Individual article page
│   ├── _app.js              # Next.js app wrapper
│   └── _document.js         # HTML document wrapper
├── components/
│   ├── Navbar.js            # Navigation bar
│   ├── Footer.js            # Footer component
│   └── ArticleCard.js       # Article card component
├── styles/
│   └── globals.css          # Global styles
├── next.config.js           # Next.js configuration
└── package.json             # Dependencies
```

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Romanelecointre/portfolio.git
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Adding Articles

Articles are stored in `data/articles.json`. To add a new article:

```json
{
  "id": 7,
  "title": "Your Article Title",
  "author": "Your Name",
  "date": "2024-07-14",
  "category": "geopolitics",
  "excerpt": "A brief excerpt of your article...",
  "content": "The full content of your article..."
}
```

## Building for Deployment

1. Build the static export:
   ```bash
   npm run build
   ```

2. The `out/` directory contains your static site, ready for deployment

## Deployment to GitHub Pages

1. Update `package.json` homepage URL:
   ```json
   "homepage": "https://romanelecointre.github.io/portfolio"
   ```

2. Install `gh-pages`:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Add to `package.json` scripts:
   ```json
   "deploy": "npm run build && gh-pages -d out"
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

5. Enable GitHub Pages in repository settings, select `gh-pages` branch

## Customization

- **Colors**: Edit the CSS variables in `styles/globals.css`
- **Navbar Brand**: Modify `components/Navbar.js`
- **Categories**: Add new category pages similar to `geopolitics.js` and `economics.js`
- **Styling**: Bootstrap classes and custom CSS in `styles/globals.css`

## Technologies Used

- **Next.js 14** - React framework
- **React 18** - UI library
- **Bootstrap 5** - CSS framework
- **Static Export** - Optimized for static hosting

## License

MIT License - Feel free to use this for your portfolio!
