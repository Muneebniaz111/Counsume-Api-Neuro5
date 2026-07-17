# Track Explorer

Track Explorer is a small single-page web app that consumes the GitHub REST API to show live, open-source repositories related to NeuroFive Solutions' training tracks.

## What this project does

The app lets users:
- Search repositories by keyword
- Filter results by track using interactive chips
- View repository cards with:
  - repository name
  - owner name
  - description
  - star count
  - fork count
  - programming language
  - a link to the GitHub repository
- See loading, empty, and error states while fetching data

## Features

- Live data from the GitHub API
- Debounced search input to reduce unnecessary requests
- Track-based filtering for:
  - All tracks
  - Machine Learning
  - Generative AI
  - Web Development
  - Data Science
  - Cloud Computing
  - Cybersecurity
- Responsive layout with modern styling

## Project files

- index.html – main HTML structure
- style.css – styling and layout
- script.js – app logic, API requests, and UI rendering

## How to run locally

Since this is a simple static website, you can run it with a local server.

### Option 1: VS Code Live Server
1. Open the project folder in VS Code
2. Install the Live Server extension if needed
3. Right-click on index.html and choose Open with Live Server

### Option 2: Python server
Run this command in the project folder:

```bash
python -m http.server 8000
```

Then open:

```text
http://127.0.0.1:8000/
```

## Notes

- The app uses GitHub's public API, so it may be limited by GitHub rate limits for unauthenticated requests.
- If GitHub returns an error, the app shows a friendly retry message.

## Technologies used

- HTML
- CSS
- JavaScript
- GitHub REST API
