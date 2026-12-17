# Quick Notes

A one-page note-taking app built with **Python, Flask, SQLite, HTML, CSS, and JavaScript**. Notes are saved in a local SQLite database and loaded without refreshing the page.

## Features

- Create and save notes using the `POST /notes` API.
- Retrieve all notes as JSON using the `GET /notes` API.
- Notes appear newest first.
- Notes remain saved after the Flask server restarts.
- Empty or whitespace-only notes are rejected by the server with HTTP `400`.
- Frontend uses `fetch()` and updates the page without a reload.

## Requirements

- Python 3.9 or newer
- pip

## Setup and run

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR-USERNAME/quick-note-app.git
   cd quick-note-app
   ```

2. **Create and activate a virtual environment** (recommended)

   Windows:
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```

   macOS / Linux:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Start the application**
   ```bash
   python app.py
   ```

5. Open **http://127.0.0.1:500** in your browser.

The SQLite database (`notes.db`) and the `notes` table are created automatically when the app starts for the first time.

## API

### `GET /notes`

Returns all notes in newest-first order.

Example response:
```json
[
  {
    "id": 2,
    "text": "Revise Flask routes",
    "created_at": "2026-12-13T06:00:00+00:00"
  }
]
```

### `POST /notes`

Request:
```json
{ "text": "My first note" }
```

Success: HTTP `201` with the saved note as JSON.

Empty note: HTTP `400`:
```json
{ "error": "Note cannot be empty." }
```

## Project structure

```text
quick-note-app/
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
```

## Screenshot

![Quick Notes application screenshot](screenshot.png)

## Quick checks

- **Persistence:** save a note, stop the server with `Ctrl+C`, run `python app.py` again, and confirm the note is still visible.
- **Server-side validation:** send an empty note directly to the API:
  ```bash
  curl -X POST http://127.0.0.1:500/notes \
    -H "Content-Type: application/json" \
    -d "{\"text\":\"   \"}"
  ```
  The server should respond with HTTP `400`.
- **API response:** visit http://127.0.0.1:500/notes to view the saved notes as JSON.

## Push to GitHub

Create an empty public repository named `quick-note-app` on GitHub. Then run:

```bash
git init
git add .
git commit -m "Build Quick Notes Flask application"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/quick-note-app.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Do not commit `notes.db`; it is ignored by Git.
