from langchain_text_splitters import RecursiveCharacterTextSplitter

def make_docs(transcript_str:str) :
    splitter = RecursiveCharacterTextSplitter(
            chunk_size = 1000,
            chunk_overlap = 200
    )
    chunks = splitter.create_documents([transcript_str])
    return chunks