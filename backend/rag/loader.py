from langchain_community.document_loaders import PyPDFLoader

#resume loader
def load_resume(pdf_path):
    loader = PyPDFLoader(pdf_path)
    documents = loader.load()
    return documents
