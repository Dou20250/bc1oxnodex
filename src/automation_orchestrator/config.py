from pydantic import BaseSettings

class Settings(BaseSettings):
    MINING_POOL_URL: str
    MINING_POOL_WORKER: str
    MINIMUM_BTC_TO_EXCHANGE: float = 0.001
    AUTO_EXCHANGE_ENABLED: bool = True
    WAVE_PHONE_NUMBER: str
    WAVE_COUNTRY: str
    ORANGE_MONEY_PHONE_NUMBER: str
    ORANGE_MONEY_COUNTRY: str
    AUTOMATION_CHECK_INTERVAL_SECONDS: int = 300
    CONTINUOUS_MODE_ENABLED: bool = True

    class Config:
        env_file = ".env"

settings = Settings()
