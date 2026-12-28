from contextlib import asynccontextmanager

from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from sqlalchemy import text
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from app.config import settings
from app.database import Base, engine, get_db

from app.models import Department, Employee

from app.routers import departments, employees


# Application lifecycle

@asynccontextmanager
async def lifespan(app: FastAPI):

    Base.metadata.create_all(bind=engine)

    yield

    engine.dispose()


# Initialize FastAPI

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="REST API for Employee Management System",
    lifespan=lifespan
)


# Configure CORS

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Register routers

app.include_router(departments.router)

app.include_router(employees.router)


# Root endpoint

@app.get("/")
def home():

    return {
        "message": "Welcome to Employee Management System",
        "version": settings.app_version
    }


# Application health check

@app.get("/health")
def health_check():

    return {
        "status": "healthy",
        "service": "employee-management-api"
    }


# Database health check

@app.get("/health/database")
def database_health(db: Session = Depends(get_db)):

    try:

        result = db.execute(
            text("SELECT current_database()")
        ).scalar_one()

        return {
            "status": "connected",
            "database": result
        }

    except SQLAlchemyError:

        raise HTTPException(
            status_code=503,
            detail="Database connection failed"
        )