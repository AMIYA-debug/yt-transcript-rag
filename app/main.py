from fastapi import FastAPI

from api.video import router as video_router
from api.chat import router as chat_router


app = FastAPI(
    title="YouTube RAG Chatbot",
    description="Chat with YouTube videos using RAG",
    version="1.0.0"
)


app.include_router(video_router)
app.include_router(chat_router)