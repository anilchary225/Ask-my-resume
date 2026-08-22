from services.llm import get_groq_llm, get_google_llm,ollama_llm
from services.prompt import prompt

# llm = get_google_llm()
# llm = get_groq_llm()
llm = ollama_llm

def ask_resume(question,retriever):
    docs = retriever.invoke(question)
    context = '\n\n'.join(
        doc.page_content for doc in docs
    )
    chain = prompt | llm
    response = chain.invoke({
        'context':context,
        'question':question
    })
    return response.content