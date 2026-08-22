from langchain_chroma import Chroma

#documents(chunks) to vector_db
def create_vectire_store(chunks,embedding_model):
    db = Chroma.from_documents(
        documents=chunks,
        embedding=embedding_model,
        persist_directory='./vector_db'
    )
    
    return db