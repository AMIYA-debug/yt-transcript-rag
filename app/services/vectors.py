from langchain_chroma import Chroma
from services.models_used import models

def vector_store(docs,video_id):
    model = models()
    vector=Chroma(
       embedding_function=model.embedding_model,
       persist_directory="db",
       collection_name=video_id
    )
    if docs is not None and vector._collection.count() == 0:
        vector.add_documents(docs)
    return  vector   
