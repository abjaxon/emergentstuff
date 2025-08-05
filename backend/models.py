from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List
from datetime import datetime
import uuid

class NewsletterSubscriptionCreate(BaseModel):
    email: EmailStr

class NewsletterSubscriptionResponse(BaseModel):
    id: str
    email: str  
    subscribed_at: datetime
    is_active: bool = True
    source: str = "newsletter_landing"
    message: str

class NewsletterSubscriptionDB(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: str
    subscribed_at: datetime = Field(default_factory=datetime.utcnow)
    is_active: bool = True
    source: str = "newsletter_landing"

class NewsletterStats(BaseModel):
    active_subscriptions: int
    total_all_time: int
    growth_rate: str