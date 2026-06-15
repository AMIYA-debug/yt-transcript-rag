# YouTube RAG Chatbot

A full-stack YouTube RAG chatbot that processes a YouTube transcript, stores transcript chunks in a vector database, and lets users ask questions about the video through a modern React frontend.

## Features

- Process YouTube videos from a URL
- Fetch and chunk English transcripts
- Store transcript embeddings with Chroma
- Ask questions using a LangChain RAG pipeline
- React + Vite frontend with TailwindCSS
- Enterprise-style responsive chat interface
- Axios API layer with Vite proxy for local development
- Dark mode support

## Tech Stack

Backend:

- FastAPI
- LangChain
- Chroma
- YouTube Transcript API
- OpenRouter-compatible OpenAI client

Frontend:

- React
- Vite
- TailwindCSS
- Axios

## Project Structure

```text
yt-rag/
├── app/
│   ├── api/
│   │   ├── chat.py
│   │   └── video.py
│   ├── models/
│   │   └── schemas.py
│   ├── services/
│   │   ├── chunking.py
│   │   ├── models_used.py
│   │   ├── rag_service.py
│   │   ├── transcript.py
│   │   └── vectors.py
│   └── main.py
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js
│   │   ├── components/
│   │   │   ├── ChatMessage.jsx
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── VideoInput.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── requirements.txt
└── README.md
```

## Prerequisites

- Python 3.10+
- Node.js 18+
- npm
- An OpenRouter/OpenAI-compatible API key

## Environment Variables

Create a `.env` file in the project root:

```env
MODEL_API_KEY=your_api_key_here
```

Do not commit real API keys.

## Backend Setup

Install Python dependencies:

```bash
pip install -r requirements.txt
```

If `requirements.txt` is empty, install the backend packages used by the app:

```bash
pip install fastapi uvicorn python-dotenv youtube-transcript-api langchain langchain-core langchain-openai langchain-chroma chromadb
```

Run the FastAPI server:

```bash
cd app
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

FastAPI docs will be available at:

```text
http://127.0.0.1:8000/docs
```

## Frontend Setup

Install frontend dependencies:

```bash
cd frontend
npm install
```

Run the Vite dev server:

```bash
npm run dev
```

Frontend will be available at:

```text
http://localhost:5173
```

The frontend uses a Vite proxy:

```text
/api -> http://127.0.0.1:8000
```

So frontend requests like `/api/process-video` are forwarded to the FastAPI backend.

## API Endpoints

### Process Video

```http
POST /process-video
```

Request:

```json
{
  "url": "https://youtube.com/watch?v=..."
}
```

Response:

```json
{
  "video_id": "abc123",
  "status": "processed"
}
```

### Chat

```http
POST /chat
```

Request:

```json
{
  "video_id": "abc123",
  "question": "What is the video about?"
}
```

Response:

```json
{
  "answer": "Generated answer..."
}
```

## Development Flow

Start the backend in one terminal:

```bash
cd app
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Then open:

```text
http://localhost:5173
```

## Frontend Build

Create a production build:

```bash
cd frontend
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Troubleshooting

If the frontend says it cannot reach the API:

- Make sure FastAPI is running at `http://127.0.0.1:8000`
- Restart the Vite dev server after changing `vite.config.js`
- Confirm the backend docs load at `http://127.0.0.1:8000/docs`
- Check the browser console and terminal logs for request errors

If video processing fails:

- Make sure the YouTube video has an English transcript
- Some videos disable transcripts
- Check that `MODEL_API_KEY` is set correctly

If chat fails after processing:

- Confirm the video was processed successfully first
- Make sure the vector store was created
- Check the backend terminal for model or embedding API errors

## Notes

- The frontend never exposes or asks the user for `video_id`; it stores it in React state after processing.
- The backend currently stores vectors using Chroma with the video ID as the collection name.
- The default model configuration is defined in `app/services/models_used.py`.
