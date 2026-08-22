from langchain_chroma import Chroma

#retrieving the response
def get_retriever(embedding_model):
    db = Chroma(
        persist_directory='./vector_db',
        embedding_function=embedding_model
    )
    retriever = db.as_retriever(
        search_kwargs={'k':3}
    )
    return retriever