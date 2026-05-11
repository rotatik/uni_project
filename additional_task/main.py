from fastapi import FastAPI, Query
from fastapi.responses import FileResponse
from pydantic import BaseModel

app = FastAPI()


taken_logins = {"admin", "user123", "root", "test", "ivan_petrov", "john_doe", "superuser"}

class LoginResponse(BaseModel):
    available: bool

@app.get("/log")
def login():
    return FileResponse("login.html")

@app.get("/check", response_model=LoginResponse)
def check_login(login: str = Query(..., min_length=1)):
    return LoginResponse(available=login.strip().lower() not in taken_logins)