import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_groq import ChatGroq
from langchain_ollama import ChatOllama

load_dotenv()

googlellm = ChatGoogleGenerativeAI(
    model='gemini-2.5-flash',
    google_api_key = os.getenv('GOOGLE_API_KEY')

)

ollama_llm = ChatOllama(
    model='llama3.2:3b',
    temperature=0.3
)

groqllm = ChatGroq(
    model='llama-3.3-70b-versatile',
    api_key=os.getenv('GROQ_API_KEY')
)

def get_groq_llm():
    return groqllm
def get_google_llm():
    return googlellm