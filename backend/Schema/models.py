from pydantic import BaseModel, Field
from typing import Optional

class Item(BaseModel):
    id: int
    name: str = Field(..., title="Item name")
    description: Optional[str] = Field(None, title="Item description")
    category_id: int = Field(..., title="Category ID")
    quantity: int = Field(..., ge=0, title="Stock quantity")
    price: float = Field(..., ge=0.0, title="Unit price")

class Category(BaseModel):
    id: int
    name: str = Field(..., title="Category name")
    description: Optional[str] = Field(None, title="Category description")

class User(BaseModel):
    id: int
    username: str = Field(..., title="Username")
    email: str = Field(..., title="Email address")
    full_name: Optional[str] = Field(None, title="Full name")
