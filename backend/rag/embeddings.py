from langchain_huggingface import HuggingFaceEmbeddings

#embeddings_model
embedding_model = HuggingFaceEmbeddings(
    model_name = 'sentence-transformers/all-MiniLM-L6-v2'
)
def get_embedding():
    return embedding_model