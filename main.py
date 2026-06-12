from fastapi import FastAPI 
from fastapi.middleware.cors import CORSMiddleware # pyright: ignore[reportMissingImports]
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import random

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return FileResponse("static/index.html")

@app.get("/telemetry")
def home():
    return {
        "speed":random.randint(20,100),
        "rpm":random.randint(3000,4000),
        "fuel":random.randint(5,100),
        "battery":random.randint(30,100),
        "temperature":random.randint(60,120)
        }

