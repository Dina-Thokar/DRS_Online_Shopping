from typing import List, Optional

from Schema.models import Item, Category, User

items: List[Item] = [
    Item(id=1, name="Wireless Mouse", description="Ergonomic wireless mouse", category_id=1, quantity=45, price=29.99),
    Item(id=2, name="Gaming Keyboard", description="RGB mechanical keyboard", category_id=1, quantity=30, price=79.99),
]

categories: List[Category] = [
    Category(id=1, name="Computer Accessories", description="Peripheral devices and accessories"),
    Category(id=2, name="Office Supplies", description="Items used in an office environment"),
]

users: List[User] = [
    User(id=1, username="admin", email="admin@example.com", full_name="System Administrator"),
    User(id=2, username="jane.doe", email="jane.doe@example.com", full_name="Jane Doe"),
]

def get_item(item_id: int) -> Optional[Item]:
    return next((item for item in items if item.id == item_id), None)


def get_category(category_id: int) -> Optional[Category]:
    return next((category for category in categories if category.id == category_id), None)


def get_user(user_id: int) -> Optional[User]:
    return next((user for user in users if user.id == user_id), None)


def add_item(item: Item) -> Item:
    items.append(item)
    return item


def add_category(category: Category) -> Category:
    categories.append(category)
    return category


def add_user(user: User) -> User:
    users.append(user)
    return user
