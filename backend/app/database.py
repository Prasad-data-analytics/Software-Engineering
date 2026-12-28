from sqlalchemy import create_engine, URL
from sqlalchemy.orm import sessionmaker, DeclarativeBase

from app.config import settings


# Database connection URL

DATABASE_URL = URL.create(
    drivername="postgresql+psycopg",
    username=settings.db_user,
    password=settings.db_password,
    host=settings.db_host,
    port=settings.db_port,
    database=settings.db_name
)


# Database engine

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True
)


# Database session factory

SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False
)


# Base class for database models

class Base(DeclarativeBase):
    pass


# Database session dependency

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()