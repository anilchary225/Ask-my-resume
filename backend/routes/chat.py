from fastapi import APIRouter

from models.chat_request import ChatRequest
from rag.embeddings import get_embedding
from rag.retriever import get_retriever
from chatbot import ask_resume

router = APIRouter()

embeddings = get_embedding()
retriever = get_retriever(embeddings)

@router.post('/chat')
def chat(request:ChatRequest):
    answer = ask_resume(
        request.question,
        retriever
    )
    return {'answer':answer}