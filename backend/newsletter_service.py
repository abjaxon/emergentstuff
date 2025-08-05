from motor.motor_asyncio import AsyncIOMotorDatabase
from models import NewsletterSubscriptionDB, NewsletterSubscriptionResponse, NewsletterStats
from datetime import datetime
from typing import List, Optional
import logging

logger = logging.getLogger(__name__)

class NewsletterService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db
        self.collection = db.newsletter_subscriptions

    async def subscribe(self, email: str) -> NewsletterSubscriptionResponse:
        """Subscribe a user to the newsletter"""
        try:
            # Check if email already exists
            existing = await self.collection.find_one({"email": email})
            
            if existing:
                logger.info(f"Email {email} already subscribed")
                return NewsletterSubscriptionResponse(
                    id=existing["id"],
                    email=existing["email"],
                    subscribed_at=existing["subscribed_at"],
                    is_active=existing["is_active"],
                    source=existing.get("source", "newsletter_landing"),
                    message="You are already subscribed to our newsletter."
                )

            # Create new subscription
            subscription = NewsletterSubscriptionDB(email=email)
            
            # Insert into database
            await self.collection.insert_one(subscription.dict())
            
            logger.info(f"New subscription created for {email}")
            return NewsletterSubscriptionResponse(
                id=subscription.id,
                email=subscription.email,
                subscribed_at=subscription.subscribed_at,
                is_active=subscription.is_active,
                source=subscription.source,
                message="Successfully subscribed to SportsLeo newsletter!"
            )

        except Exception as e:
            logger.error(f"Error subscribing {email}: {str(e)}")
            raise

    async def get_all_subscriptions(self) -> List[dict]:
        """Get all active subscriptions"""
        try:
            subscriptions = await self.collection.find({"is_active": True}).to_list(1000)
            # Convert MongoDB documents to clean dictionaries
            clean_subscriptions = []
            for sub in subscriptions:
                clean_sub = {
                    "id": sub.get("id"),
                    "email": sub.get("email"),
                    "subscribed_at": sub.get("subscribed_at"),
                    "is_active": sub.get("is_active", True),
                    "source": sub.get("source", "newsletter_landing")
                }
                clean_subscriptions.append(clean_sub)
            return clean_subscriptions
        except Exception as e:
            logger.error(f"Error fetching subscriptions: {str(e)}")
            raise

    async def unsubscribe(self, email: str) -> bool:
        """Unsubscribe a user from the newsletter"""
        try:
            result = await self.collection.update_one(
                {"email": email},
                {"$set": {"is_active": False}}
            )
            return result.modified_count > 0
        except Exception as e:
            logger.error(f"Error unsubscribing {email}: {str(e)}")
            raise

    async def get_stats(self) -> NewsletterStats:
        """Get newsletter statistics"""
        try:
            active_count = await self.collection.count_documents({"is_active": True})
            total_count = await self.collection.count_documents({})
            
            return NewsletterStats(
                active_subscriptions=active_count,
                total_all_time=total_count,
                growth_rate="Growing daily!"
            )
        except Exception as e:
            logger.error(f"Error getting stats: {str(e)}")
            raise

    async def create_indexes(self):
        """Create database indexes for better performance"""
        try:
            # Create unique index on email
            await self.collection.create_index("email", unique=True)
            # Create index on is_active for faster queries
            await self.collection.create_index("is_active")
            # Create index on subscribed_at for sorting
            await self.collection.create_index("subscribed_at")
            logger.info("Database indexes created successfully")
        except Exception as e:
            logger.warning(f"Error creating indexes: {str(e)}")
            # Don't raise, as indexes might already exist