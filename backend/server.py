from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List

# Import our models and services
from models import (
    NewsletterSubscriptionCreate, 
    NewsletterSubscriptionResponse,
    NewsletterStats
)
from newsletter_service import NewsletterService

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create newsletter service
newsletter_service = NewsletterService(db)

# Create the main app without a prefix
app = FastAPI(title="SportsLeo Newsletter API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

@api_router.get("/")
async def root():
    return {"message": "SportsLeo Newsletter API is running!"}

# Newsletter subscription endpoints
@api_router.post("/newsletter/subscribe", response_model=NewsletterSubscriptionResponse)
async def subscribe_to_newsletter(subscription: NewsletterSubscriptionCreate):
    """Subscribe a user to the SportsLeo newsletter"""
    try:
        result = await newsletter_service.subscribe(subscription.email)
        return result
    except Exception as e:
        logger.error(f"Subscription error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")

@api_router.get("/newsletter/subscriptions")
async def get_all_subscriptions():
    """Get all active newsletter subscriptions (Admin endpoint)"""
    try:
        subscriptions = await newsletter_service.get_all_subscriptions()
        return subscriptions
    except Exception as e:
        logger.error(f"Get subscriptions error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")

@api_router.post("/newsletter/unsubscribe")
async def unsubscribe_from_newsletter(subscription: NewsletterSubscriptionCreate):
    """Unsubscribe a user from the newsletter"""
    try:
        success = await newsletter_service.unsubscribe(subscription.email)
        if success:
            return {"message": "Successfully unsubscribed from newsletter"}
        else:
            return {"message": "Email not found in subscription list"}
    except Exception as e:
        logger.error(f"Unsubscribe error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")

@api_router.get("/newsletter/stats", response_model=NewsletterStats)
async def get_newsletter_stats():
    """Get newsletter subscription statistics"""
    try:
        stats = await newsletter_service.get_stats()
        return stats
    except Exception as e:
        logger.error(f"Stats error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    """Initialize database indexes on startup"""
    try:
        await newsletter_service.create_indexes()
        logger.info("SportsLeo Newsletter API started successfully")
    except Exception as e:
        logger.error(f"Startup error: {str(e)}")

@app.on_event("shutdown")
async def shutdown_db_client():
    """Close database connection on shutdown"""
    client.close()
    logger.info("Database connection closed")