from rag.loader import load_resume #documents
from rag.embeddings import get_embedding #embedding model
from rag.splitter import split_resume #chunks
from vector_db.chroma_db import create_vectire_store #vector db
from rag.retriever import get_retriever
from chatbot import ask_resume

# docs = load_resume('resume/VADLA  ANIL.pdf')
# chunks = split_resume(docs)
embedding = get_embedding()

# db = create_vectire_store(chunks,embedding)

# print('Resume indexed sucessfully')
# print('pages: ',len(docs))
# print('chunks',len(chunks))

retriever = get_retriever(embedding)
while True:
    q = input('You:')
    if q.lower() in ['quit','exit']:
        break
    answer = ask_resume(q,retriever)
    print('\nAI:',answer)