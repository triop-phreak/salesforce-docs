---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28162e1a30971e453468d86e9a90ba41eeb8186decfbb9ebdeaf067ebc43f7d0
title: Wishlist SPI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/retail-cloud/reference/generated-api-specs/wishlist-spi.md
canonical_url: https://developer.salesforce.com/docs/commerce/retail-cloud/references/wishlist-spi
source_site: developer.salesforce.com
content_type: documentation
content_hash: 298b88552909f48489200136a4a37b724be745500bba3aa764f05753012748c4
products:
  - Retail
---
Wishlist SPI

# Wishlist SPI

[Download specification](https://developer.salesforce.com/static/commercecloud/retail-cloud/wishlist-spi/wishlist-spi-oas-public.yaml)

Merchant SPI to perform wishlist operations via a customer-managed provider adapter. This SPI allows retailers to integrate any wishlist provider without Retail Cloud engineering involvement. APIs include get wishlist, add products, and remove products. The API returns product IDs only; POS enriches them with full details from Solr.

**Version:** 2.3.4

## Tags

### Wishlist SPI

[Download specification](https://developer.salesforce.com/static/commercecloud/retail-cloud/wishlist-spi/wishlist-spi-oas-public.yaml)

Merchant SPI to perform wishlist operations via a customer-managed provider adapter. This SPI allows retailers to integrate any wishlist provider without Retail Cloud engineering involvement. APIs include get wishlist, add products, and remove products. The API returns product IDs only; POS enriches them with full details from Solr.

## Operations

### GET Get Customer Wishlist

`GET /merchant/spi/sample/endpoint/sa/customer/{customerId}/wishlist`

Operation ID: `getWishlist`. Tags: Wishlist SPI.

Retrieves the customer's wishlist as a list of product IDs. Point of Sale enriches these IDs with full product details from Solr.

On error, set `errorCode` and `errorMessage`, and leave `wishListProducts` unset.

#### Parameters

*   `customerId` (path, string, required) ID of the customer who owns the wishlist.  
    Example: `CUST001`.

#### Responses

*   **default** The product IDs in the customer's wishlist, or an error.
    
    Media type: `application/json`. Schema: `SpiWishlistResponse`.
    
    _Example: wishlist_ Wishlist with two products
    
    ```
    {
      "wishListProducts": [
        "PROD001",
        "PROD002"
      ]
    }
    ```
    
    _Example: error_ Error
    
    ```
    {
      "errorCode": "INTERNAL_ERROR",
      "errorMessage": "Invalid request. Please check the request and try again."
    }
    ```
    

### POST Add Products to Wishlist

`POST /merchant/spi/sample/endpoint/sa/customer/{customerId}/wishlist`

Operation ID: `addToWishlist`. Tags: Wishlist SPI.

Adds one or more products to the customer's wishlist and returns the updated wishlist as a list of product IDs.

On error, set `errorCode` and `errorMessage`, and leave `wishListProducts` unset.

#### Parameters

*   `customerId` (path, string, required) ID of the customer who owns the wishlist.  
    Example: `CUST001`.

#### Request body

Media type: `application/json`. Schema: `SpiAddToWishlistRequest`.

_Example: addProducts_ Add two products

```
{
  "customerId": "CUST001",
  "products": [
    "PROD001",
    "PROD002"
  ]
}
```

#### Responses

*   **default** The updated list of product IDs in the customer's wishlist, or an error.
    
    Media type: `application/json`. Schema: `SpiWishlistResponse`.
    
    _Example: updatedWishlist_ Updated wishlist
    
    ```
    {
      "wishListProducts": [
        "PROD001",
        "PROD002",
        "PROD003"
      ]
    }
    ```
    
    _Example: error_ Error
    
    ```
    {
      "errorCode": "INTERNAL_ERROR",
      "errorMessage": "Invalid request. Please check the request and try again."
    }
    ```
    

### DELETE Remove Product from Wishlist

`DELETE /merchant/spi/sample/endpoint/sa/customer/{customerId}/wishlist`

Operation ID: `removeFromWishlist`. Tags: Wishlist SPI.

Removes a product from the customer's wishlist and returns the updated wishlist as a list of product IDs. Specify the product to remove in the `productId` query parameter, for example `DELETE /customer/CUST001/wishlist?productId=PROD001`.

All three operations (GET, POST, and DELETE) use the same path, `/customer/{customerId}/wishlist`, and differ only by HTTP method, so you configure a single endpoint in CMS.

On error, set `errorCode` and `errorMessage`, and leave `wishListProducts` unset.

#### Parameters

*   `customerId` (path, string, required) ID of the customer who owns the wishlist.  
    Example: `CUST001`.
*   `productId` (query, string) ID of the product to remove from the wishlist.  
    Example: `PROD001`.

#### Responses

*   **default** The updated list of product IDs in the customer's wishlist, or an error.
    
    Media type: `application/json`. Schema: `SpiWishlistResponse`.
    
    _Example: updatedWishlist_ Updated wishlist
    
    ```
    {
      "wishListProducts": [
        "PROD002",
        "PROD003"
      ]
    }
    ```
    
    _Example: error_ Error
    
    ```
    {
      "errorCode": "INTERNAL_ERROR",
      "errorMessage": "Invalid request. Please check the request and try again."
    }
    ```
    

## Schemas

### SpiWishlistResponse

SPI response that returns minimal product identifiers.

*   `errorMessage` (_string_, nullable) Error message shown to the user  
    Example: `Invalid request. Please check the request and try again.`.
*   `errorCode` (_string_, nullable) Error code shown to the user  
    Example: `INTERNAL_ERROR`.
*   `wishListProducts` (_array of string_) IDs of all products in the customer's wishlist.
    
    Each item: Product ID.
    
      
    Items: Example: `PROD001`.
*   `error` (_boolean_)

### SpiAddToWishlistRequest

SPI request to add products to a customer's wishlist.

*   `customerId` (_string_, required) ID of the customer who owns the wishlist.  
    Example: `CUST001`.
*   `products` (_array of string_, required) IDs of the products to add to the wishlist.
    
    Each item: Product ID.
    
      
    Items: Example: `PROD001`.