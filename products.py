from flask import Blueprint, request
from models import Product
from database import products_collection, users_collection
from flask_jwt_extended import jwt_required, get_jwt_identity

products = Blueprint("products", __name__)

#This fuction display all products in the dastabase
@products.route("/products", methods=["GET"])
def get_products():
    products = list(products_collection.find({}, {"_id":0}))
    return products

#This fuction display one product defined by its id, "sku"
@products.route("/products/<sku>", methods=["GET"])
def get_product(sku):
    product = products_collection.find_one({"sku":sku}, {"_id":0} )
    if product:
        return product
    return {"error":"Product not find"}, 404

#This fuction add products to the database and the ones that display
@products.route("/products", methods=["POST"])
@jwt_required()
def create_product():
    try:
        email = get_jwt_identity()
        user = users_collection.find_one({"email": email})
        if user["role"] != "admin":
            return {"error": "Unauthorized"}, 403

        new_product = request.get_json()
        product = Product(**new_product)
        products_collection.insert_one(product.model_dump())
        return product.model_dump(),201
    except Exception as e:
            print(f"ERROR: {e}")
            return {"error":str(e)}, 400
    
#This fuction update the products to the database and the ones that display
@products.route("/products/<sku>", methods=["PUT"])
@jwt_required()
def update_product(sku):
     update_product = request.get_json()
     products_collection.update_one({"sku": int(sku)}, {"$set": update_product})
     product = products_collection.find_one({"sku":int(sku)}, {"_id":0})
     if product:
          return product
     return {"error":"Product not found"}, 404

#This fuction delete the products to the database and the ones that display
@products.route("/products/<sku>", methods=["DELETE"])
@jwt_required()
def delete_product(sku):
    email = get_jwt_identity()
    user = users_collection.find_one({"email": email})
    if user["role"] != "admin":
        return {"error": "Unauthorized"}, 403
    
    result = products_collection.delete_one({"sku":int(sku)})
    if result.deleted_count > 0:
        return {"message": "Product deleted"}, 200
    return {"error": "Product not found"}, 404


