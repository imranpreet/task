# Movie Card Component

A reusable React MovieCard component that displays movie information with beautiful styling.

## Features

- ✨ Reusable MovieCard component
- 🎨 Two styling options: Custom CSS and Tailwind CSS
- 📱 Responsive design
- 🖼️ Movie poster display
- ⭐ Rating badge with star icon
- 🎬 Movie title and release year
- 🌈 Hover effects and animations
- 📊 Sample static data included

## Component Props

The MovieCard component accepts the following props:

- `poster` (string): URL of the movie poster image
- `title` (string): Movie title
- `year` (number|string): Release year
- `rating` (number): Movie rating (0-10)

## Usage Example

```jsx
import MovieCard from './components/MovieCard';

<MovieCard
  poster="https://example.com/poster.jpg"
  title="The Shawshank Redemption"
  year={1994}
  rating={9.3}
/>
```

## Installation & Running

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually http://localhost:5173)

## Project Structure

```
task/
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx          # CSS version
│   │   ├── MovieCard.css          # Custom styles
│   │   └── MovieCardTailwind.jsx  # Tailwind version
│   ├── data/
│   │   └── sampleMovies.js        # Sample movie data
│   ├── App.jsx                    # Main app component
│   ├── App.css                    # App styles
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles with Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Styling Options

The app includes both CSS and Tailwind CSS versions of the MovieCard component. You can toggle between them using the buttons in the app header.

### CSS Version (`MovieCard.jsx`)
- Uses custom CSS with traditional class-based styling
- Defined in `MovieCard.css`

### Tailwind Version (`MovieCardTailwind.jsx`)
- Uses Tailwind CSS utility classes
- No separate CSS file needed

## Customization

You can easily customize the MovieCard by:
- Modifying the styles in `MovieCard.css` or Tailwind classes
- Adding more movie data in `sampleMovies.js`
- Extending the component with additional props (genre, description, etc.)

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- PostCSS
- Autoprefixer
