from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class User(BaseModel):
    name: str
    email: EmailStr
    password: str
    phone: str
    linkedin: str
    bio: str | None = None
    role: str
    skills: list[str]
    looking_for: str
    startupIdea: str | None = None


@app.get("/")
def home():
    return {"message": "HackMatch API Running Successfully"}


@app.get("/test-db")
def test_db():
    return {
        "success": True,
        "message": "Test Endpoint Working"
    }


@app.post("/register")
def register(user_data: User):

    print("========== REGISTER CALLED ==========")
    print(user_data)

    return {
        "success": True,
        "message": "API Working",
        "data": {
            "name": user_data.name,
            "email": user_data.email
        }
    }