from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List

from Core.config import CORS_ORIGINS
from Schema.models import Item, Category, User
from Services.inventory import (
    items,
    categories,
    users,
    get_item,
    get_category,
    get_user,
    add_item,
    add_category,
    add_user,
)

app = FastAPI(
    title="Inventory System API",
    description="Simple inventory API with items, categories, and users.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/items", response_model=List[Item])
def read_items() -> List[Item]:
    return items

@app.get("/items/{item_id}", response_model=Item)
def read_item(item_id: int) -> Item:
    item = get_item(item_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

@app.post("/items", response_model=Item, status_code=201)
def create_item(item: Item) -> Item:
    if get_item(item.id) is not None:
        raise HTTPException(status_code=400, detail="Item ID already exists")
    return add_item(item)

@app.get("/categories", response_model=List[Category])
def read_categories() -> List[Category]:
    return categories

@app.get("/categories/{category_id}", response_model=Category)
def read_category(category_id: int) -> Category:
    category = get_category(category_id)
    if category is None:
        raise HTTPException(status_code=404, detail="Category not found")
    return category

@app.post("/categories", response_model=Category, status_code=201)
def create_category(category: Category) -> Category:
    if get_category(category.id) is not None:
        raise HTTPException(status_code=400, detail="Category ID already exists")
    return add_category(category)

@app.get("/users", response_model=List[User])
def read_users() -> List[User]:
    return users

@app.get("/users/{user_id}", response_model=User)
def read_user(user_id: int) -> User:
    user = get_user(user_id)
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return user

@app.post("/users", response_model=User, status_code=201)
def create_user(user: User) -> User:
    if get_user(user.id) is not None:
        raise HTTPException(status_code=400, detail="User ID already exists")
    return add_user(user)
