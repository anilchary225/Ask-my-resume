from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_template(
    '''You are AskMyResume.
    Answer ONLY using the resume context below.
    If the answer is not found in the resume context then, reply:
    "I couldn't found the information from resume."
    
    resume context {context}
    
    question {question}
    '''
)