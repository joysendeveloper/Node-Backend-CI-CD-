#!/bin/bash

BASE_URL="http://localhost:5001/api/products"

echo "1. GET All Products (Should be empty)"
curl -s "$BASE_URL" | grep "\[\]" && echo "PASS" || echo "FAIL"

echo "2. POST New Product"
RESPONSE=$(curl -s -X POST -H "Content-Type: application/json" -d '{"name": "Mouse", "price": 50}' "$BASE_URL")
echo "Response: $RESPONSE"
ID=$(echo $RESPONSE | jq -r '.id')
echo "Created ID: $ID"

if [ "$ID" != "null" ]; then
    echo "PASS"
else
    echo "FAIL"
    exit 1
fi

echo "3. GET Updated Product"
curl -s "$BASE_URL/$ID" | grep "Mouse" && echo "PASS" || echo "FAIL"

echo "4. PUT Update Product"
curl -s -X PUT -H "Content-Type: application/json" -d '{"price": 60}' "$BASE_URL/$ID" | grep "60" && echo "PASS" || echo "FAIL"

echo "5. DELETE Product"
curl -s -X DELETE "$BASE_URL/$ID" | grep "deleted successfully" && echo "PASS" || echo "FAIL"

echo "6. GET All Products (Should be empty again)"
curl -s "$BASE_URL" | grep "\[\]" && echo "PASS" || echo "FAIL"
