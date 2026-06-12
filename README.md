# Advice Generator App

A modern advice generator built with vanilla JavaScript that fetches random advice, keeps track of viewing history, allows users to save favorite advice, and persists data using Local Storage.

## Features

### Random Advice Generation
- Fetches random advice from the Advice Slip API
- Generates a new piece of advice with a single click
- Displays the advice ID and content

### History Tracking
- Automatically stores previously viewed advice
- View all generated advice in a dedicated History section
- Click any history item to view it again
- Clear all history entries

### Favorites System
- Save advice to a Favorites list
- Remove advice from Favorites
- Visual indicators for saved advice
- Prevents duplicate favorites

### Data Persistence
- History is saved in Local Storage
- Favorites are saved in Local Storage

### Responsive Design
- Optimized for mobile devices
- Responsive layout for tablets and desktops
- Accessible controls and interactions

## Built With

- HTML5
- CSS3
- Vanilla JavaScript (ES Modules)
- Local Storage API
- Advice Slip API

## Project Structure

text src/ ├── js/ │   ├── main.js │   ├── ui.js │   ├── state.js │   ├── storage.js │   └── quotes.js ├── images/ ├── fonts/ ├── index.html └── style.css 

## How It Works

1. A random advice slip is fetched from the API.
2. The advice is displayed on the main card.
3. Every generated advice is stored in History.
4. Users can save advice to Favorites.
5. History and Favorites are persisted using Local Storage.
6. Users can revisit previously viewed advice from History.

## Future Improvements

- Copy advice to clipboard
- Share advice on social media
- Keyboard shortcuts
- Advice categories and filters
- Export/import saved advice

## Author

Built by [Deveins].
