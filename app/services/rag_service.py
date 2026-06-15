from services.models_used import models
from langchain_core.prompts import PromptTemplate 
from langchain_core.runnables import (
    RunnableParallel,
    RunnableLambda,
    RunnablePassthrough
)
from langchain_core.output_parsers import StrOutputParser
from services.vectors import vector_store


def format_docs(docs):
    context_text = "\n".join(doc.page_content for doc in docs)
    return context_text

def model_prompt():
    prompt = PromptTemplate(
        template="""
                   You are an expert YouTube video assistant.
                   Answer the user's question using only the provided context.

                    Use:
                    - Headings
                    - Bullet points
                    - Short paragraphs
                    Context:
                    {context}
                    Question:
                    {question}
                    """,
        input_variables=["context","question"]
    )
    return prompt
def vector_retriever(vector_store):
    retriever= vector_store.as_retriever(
          search_type="similarity",
          search_kwargs={"k": 2 }
     )
    return retriever
  
def context_chain(retriever):
    chain = RunnableParallel({
       "context": retriever | RunnableLambda(format_docs),
       "question": RunnablePassthrough(),
    })
    return chain
def main_chain(context_chain,prompt,model):
    parser = StrOutputParser()
    main = context_chain | prompt | model.text_model | parser
    return main

def answer_question(video_id: str,question: str):
    model = models()
    vector =vector_store(docs=None,video_id=video_id)
    retriever = vector_retriever(vector)
    chain = main_chain(context_chain(retriever),model_prompt(),model)
    answer = chain.invoke(question)
    
    return answer