from langchain_text_splitters import RecursiveCharacterTextSplitter

#Text Splitters
def split_resume(documents):
    splitter = RecursiveCharacterTextSplitter(
        chunk_size = 800,
        chunk_overlap = 150
    )
    chunks = splitter.split_documents(documents)
    return chunks