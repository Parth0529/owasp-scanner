from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    SECRET_KEY: str = "replace-this-key"
    SQLALCHEMY_DATABASE_URI: str = "sqlite:///./db.sqlite3"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7

    class Config:
        env_file = ".env"

settings = Settings()
