from pydantic import BaseModel
from typing import Optional
from typing import List
from datetime import datetime


class Product(BaseModel):
    sku : int
    name : str
    price : float
    type : str
    available : bool
    stock : int 
    description : str
    image_url : str
    size : Optional[str] = None
    color : Optional[str] = None
    

class CartItem(BaseModel):
    sku: int       
    quantity: int  

class Cart(BaseModel):
    user_email: str        
    items: List[CartItem]  

class Order(BaseModel):
    user_name : str
    items : List[CartItem]
    purchase_date : datetime
    status : str

class User(BaseModel):
    name : str
    last_name : str
    email : str
    password : str
    role : str = "user"



