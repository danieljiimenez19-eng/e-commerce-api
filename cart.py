from flask import Blueprint, request
from database import cart_collection ,products_collection
from models import Cart, CartItem
from flask_jwt_extended import jwt_required, get_jwt_identity

cart = Blueprint("cart", __name__)

@cart.route("/cart", methods=["GET"])
@jwt_required()
def get_cart():
    email = get_jwt_identity()
    cart = list(cart_collection.find({"user_email":email}, {"_id":0}))
    for item in cart[0]["items"]:
        product = products_collection.find_one({"sku": item["sku"]}, {"name": 1, "price": 1, "image_url": 1, "_id": 0})
        item["product"] = product
    return cart

@cart.route("/cart", methods=["POST"])
@jwt_required()
def add_to_cart():
    email = get_jwt_identity()
    add_to_cart = request.get_json()
    cartitem = CartItem(**add_to_cart)
    cart = cart_collection.find_one({"user_email":email}, {"_id":0})
    if cart:
        cart_collection.update_one({"user_email":email},{"$push": {"items":cartitem.model_dump()}})
        cart = cart_collection.find_one({"user_email":email},{"_id": 0})
        return cart
    else:
        cart_collection.insert_one({
            "user_email": email,
            "items": [cartitem.model_dump()]
        })
        return {"message": "Cart created"}, 201
    
@cart.route("/cart/<sku>", methods=["DELETE"])
@jwt_required()
def delete_item(sku):
    email = get_jwt_identity()
    result = cart_collection.update_one(
        {"user_email": email},
        {"$pull": {"items": {"sku": int(sku)}}}
    )
    if result.modified_count > 0:
        return {"message": "Product deleted"}, 200
    return {"error": "Product not found"}, 404

