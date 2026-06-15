from langchain_openai import ChatOpenAI ,OpenAIEmbeddings
import os 
from dotenv import load_dotenv

load_dotenv()

class models:
    def __init__(self):
      self.api_key = os.getenv("MODEL_API_KEY")
      self.base_url = "https://openrouter.ai/api/v1"
      self.text_model = ChatOpenAI(
            model="google/gemma-4-31b-it:free",
            api_key=self.api_key,
            base_url=self.base_url    
        )
      self.embedding_model = OpenAIEmbeddings(
            model="text-embedding-3-small",
            api_key=self.api_key,
            base_url=self.base_url
        )