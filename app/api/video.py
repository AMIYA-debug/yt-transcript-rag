from fastapi import APIRouter
from models.schemas import Process_video_request , process_video
from services.transcript import (
    get_video_id,
    transcript_lst,
    transcript_to_text
)
from services.chunking import make_docs
from services.vectors import vector_store


router = APIRouter()

@router.post("/process-video",response_model=process_video)

def process_yt_video(request: Process_video_request):

    video_id = get_video_id(str(request.url))
    transcript = transcript_lst(video_id)
    transcript_text = transcript_to_text(transcript)
    docs = make_docs( transcript_text)
    vector_store(docs,video_id)

    return process_video(
        video_id=video_id,
        status="processed"
    )