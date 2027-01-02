---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32999236db2abb244cdfef324e592456988000938fd71d10a8ffd26ecb064b5d
title: Shop Categories (deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/generated-api-specs/ocapi-shop-categories.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/ocapi-shop-categories
source_site: developer.salesforce.com
content_type: documentation
content_hash: d18201202998d9133f28bccf73bcff2a52382888b8ec3a4c87f41acb54333a66
products:
  - B2C Commerce
---
Shop Categories (deprecated)

# Shop Categories (deprecated)

The Shop API endpoints enable developers to build full shopper-experience applications such as storefronts. They are designed for high-scale usage, and include a number of areas such as Baskets & Orders, Customers, Products and Pricing. Shop API endpoints are typically read-only APIs, with the exception of baskets and orders.

**Version:** 25.6

## Servers

*   `https://{host}/s/{siteId}/dw/shop/v25_6`

Protocols: https.

## Security

*   `customers_auth` (basic) User authentication either for a registered or a guest customer (selectable in request body). Access via Base64 encoded customer:password string as 'Authorization: Basic' header.
*   `oauth2_application` (oauth2) Authentication flow with client ID and password with account manager.
    *   OAuth flow application (tokenUrl: https://account.demandware.com:443/dwsso/oauth2/access\_token)
    *   Scope x-info: Scopes are NOT supported. This is just a dummy, because the 'scopes' field is required.
*   `client_id` (apiKey) Add client ID for application identification. Alternative as 'client\_id' query parameter.
    *   API key in header: x-dw-client-id

## Operations

### GET Get multiple categories

`GET /categories/({ids})`

Operation ID: `Get multiple categories`. Tags: categories. Security: client\_id; customers\_auth.

When you use the URL template below, the server returns multiple categories (a result object of category documents). You can use this template as a convenient way of obtaining multiple categories in a single request, instead of issuing separate requests for each category. You can specify multiple ids (up to a maximum of 50). You must enclose the list of ids in parentheses. If a category identifier contains a parenthesis or the separator sign, you must URL encode the character.

This endpoint fetches both online and offline categories. For offline categories, only the top-level category is returned, not offline subcategories.

Using a large value for levels can cause performance issues when there is a large and deep category tree.

#### Parameters

*   `ids` (path, array of string, required) The comma separated list of category ids.  
    Maximum length: 256.
*   `levels` (query, integer (int32)) Specifies how many levels of nested subcategories you want the server to return. The default value is 1. Valid values are 0, 1, or 2. Only online subcategories are returned.  
    Minimum: 0.
*   `locale` (query, string) The locale context.

#### Responses

*   **default**
    
    Media type: `application/json, text/xml`. Schema: `category_result`.
    

### GET Get category

`GET /categories/{id}`

Operation ID: `Get category`. Tags: categories. Security: client\_id; customers\_auth.

When you use the URL template below, the server returns a category identified by its id; by default, the server also returns the first level of subcategories, but you can specify another level by setting the levels parameter.

This endpoint fetches both online and offline categories. For offline categories, only the top-level category is returned, not offline subcategories.

Using a large value for levels can cause performance issues when there is a large and deep category tree.

This endpoint may return the following faults:

*   404 - CategoryNotFoundException - Thrown if no online or offline category is found with the specified ID.

#### Parameters

*   `id` (path, string, required) The id of the requested category.  
    Maximum length: 256.
*   `levels` (query, integer (int32)) Specifies how many levels of nested subcategories you want the server to return. The default value is 1. Valid values are 0, 1, or 2. Only online subcategories are returned.  
    Minimum: 0.
*   `locale` (query, string) The locale context.

#### Responses

*   **404** `CategoryNotFoundException` - Thrown if no online or offline category is found with the specified ID.
    
    Media type: `application/json, text/xml`. Schema: `fault`.
    
*   **default**
    
    Media type: `application/json, text/xml`. Schema: `category`.
    

## Schemas

### category\_result

Result document containing an array of categories.

*   `count` (_integer (int32)_) The number of returned documents.
*   `data` (_array of category_) The array of category documents.
*   `total` (_integer (int32)_) The total number of documents.

_Example_

```
{
  "count": 2,
  "data": [
    {
      "description": "",
      "id": "mens",
      "image": "http://foo.com.bar.jpg",
      "name": "Mens",
      "parent_category_id": "root",
      "thumbnail": "http://foo.com.bar.jpg"
    },
    {
      "description": "",
      "id": "womens",
      "image": "http://foo.com.bar.jpg",
      "name": "Womens",
      "parent_category_id": "root",
      "thumbnail": "http://foo.com.bar.jpg"
    }
  ],
  "total": 2
}
```

### fault

Document representing a fault message that is returned whenever the HTTP status code is greater than or equal to 400 (which indicates an error).

*   `arguments` (_object_)
    
    A map that provides fault arguments.
    
    Data can be used to provide error messages on the client side.
    
    Additional properties: `object`.
    
*   `cause` (_cause_)
*   `display_message_pattern` (_string_) The localized display message pattern, if the request parameter display\_locale was given
*   `message` (_string_) The message text of the java exception.
*   `stack_trace` (_string_)
*   `type` (_string_) The name of the java exception.

### category

Document representing a category.

*   `categories` (_array of category_) Array of subcategories. Can be empty.
*   `description` (_string_) The localized description of the category.
*   `id` (_string_) The id of the category.
*   `image` (_string_) The URL to the category image.
*   `name` (_string_) The localized name of the category.
*   `page_description` (_string_) The localized page description of the category.
*   `page_keywords` (_string_) The localized page keywords of the category.
*   `page_title` (_string_) The localized page title of the category.
*   `parent_category_id` (_string_) The id of the parent category.
*   `parent_category_tree` (_array of path\_record_) List of parent categories
*   `thumbnail` (_string_) The URL to the category thumbnail.

_Example_

```
{
  "categories": [
    {
      "categories": [
        {
          "description": "",
          "id": "footwear",
          "image": "http://foo.com.bar.jpg",
          "name": "Footwear",
          "parent_category_id": "mens",
          "thumbnail": "http://foo.com.bar.jpg"
        },
        {
          "description": "",
          "id": "clothing",
          "image": "http://foo.com.bar.jpg",
          "name": "Clothing",
          "parent_category_id": "mens",
          "thumbnail": "http://foo.com.bar.jpg"
        }
      ],
      "description": "",
      "id": "mens",
      "image": "http://foo.com.bar.jpg",
      "name": "Mens",
      "parent_category_id": "root",
      "thumbnail": "http://foo.com.bar.jpg"
    },
    {
      "categories": [
        {
          "description": "",
          "id": "footwear",
          "image": "http://foo.com.bar.jpg",
          "name": "Footwear",
          "parent_category_id": "womens",
          "thumbnail": "http://foo.com.bar.jpg"
        },
        {
          "description": "",
          "id": "clothing",
          "image": "http://foo.com.bar.jpg",
          "name": "Clothing",
          "parent_category_id": "womens",
          "thumbnail": "http://foo.com.bar.jpg"
        }
      ],
      "description": "",
      "id": "womens",
      "image": "http://foo.com.bar.jpg",
      "name": "Womens",
      "parent_category_id": "root",
      "thumbnail": "http://foo.com.bar.jpg"
    }
  ],
  "id": "root"
}
```

### cause

*   `cause` (_cause_)
*   `message` (_string_)
*   `type` (_string_)

### path\_record

Document representing most basic info (id and name) of a category or catalog.

*   `id` (_string_) The id of the category path.
*   `name` (_string_) The name of the category path.