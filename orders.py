from flask import Blueprint, request
from database import orders_collection, cart_collection
from models import Order
from flask_jwt_extended import jwt_required
from flask_jwt_extended import get_jwt_identity
from datetime import datetime

orders = Blueprint("order",__name__)

@orders.route("/orders", methods=["POST"])
@jwt_required()
def create_order():
    email = get_jwt_identity()
    order = cart_collection.find_one({"user_email":email}, {"_id":0})
    if order:
        orders_collection.insert_one({
            "user_name": email,
            "items": order["items"],
            "purchase_date" : datetime.now(),
            "status" : "pending"
            })
        empty_cart = cart_collection.update_one({ "user_email": email}, { "$set": { "items": [] } })
        if empty_cart.modified_count > 0:
            return {"message": "Cart emptied and order created"}, 200
    return {"error": "Cart not found"}, 404
    
@orders.route("/orders", methods=["GET"])
@jwt_required()    
def get_orders():
    email = get_jwt_identity()
    orders = list(orders_collection.find(
        {"user_name":email},
          {"_id":0}))
    if orders: 
        return orders
    return {"error": "Orders not found"}, 404



        




    


