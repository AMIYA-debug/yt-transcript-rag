from fastapi import APIRouter, HTTPException
from models.schemas import chat_request,chat_response
from services.rag_service import answer_question

router = APIRouter()


@router.post("/chat",response_model=chat_response)
def chat(request: chat_request):
    try:
        answer = answer_question(video_id=request.video_id,question=request.question)
        return chat_response(answer=answer)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e) )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")