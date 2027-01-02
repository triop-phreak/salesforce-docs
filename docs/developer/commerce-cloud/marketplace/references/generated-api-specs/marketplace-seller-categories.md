---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ab2199f7da135e13ac6e6aaad2c0ad16b7bafe52be25e86fb6455ac984de446
title: Categories
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/marketplace/references/generated-api-specs/marketplace-seller-categories.md
canonical_url: https://developer.salesforce.com/docs/commerce/marketplace/references/marketplace-seller-categories
source_site: developer.salesforce.com
content_type: documentation
content_hash: e07110cd5ad3b8f97ac2cefe9daeb8d19cd01d877b3b911244bf3edc9a8fb70e
products:
  - Commerce
---
Categories

# Categories

Categories are necessary so that your products appear on the site. Sellers may upload their own categories, but these will not appear directly in the e-commerce environment. This is because, after uploading your categories, you can access the salesforce environment and perform a match with the e-commerce categories, so that the products in your categories are automatically uploaded into the e-commerce categories.

**Version:** 1.0.0

## Servers

*   `https://login.salesforce.com`
*   `http://mydomainname.my.site.com`
*   `http://{{community-url}}`
*   `http://{{base-url}}`

## Security

*   `oauth2Auth` (http)
    *   HTTP scheme: oauth2
*   `bearerAuth` (http)
    *   HTTP scheme: bearer

## Operations

### PATCH Create or Update Category

`PATCH /services/data/v51.0/sobjects/Atonit_Mktplace__Category__c/Atonit_Mktplace__External_Id__c/{seller-api-prefix}-category-1`

Operation ID: `Create or Update Category`. Tags: Category. Security: bearerAuth.

To perform different types of updates on categories, you can provide different JSON data in the request body. The following examples are included in the request body section of this page:

**Example 1 of 2**: `Create or update category`

This call allows you to both create and update a seller category. If a category already exists with the ID provided in the URL, it will be updated, otherwise it will be created. The rule for the ID is that it must start with the seller-api-prefix and contain only letters, numbers and `-`.

The value of `Atonit_Mktplace__Matched_Category__r` must be one of the IDs of the marketplace categories from "Get All Marketplace Category". It is not mandatory to create a category, but it may need to be completed either by integration or directly on the Seller Center match screen.

**Example 2 of 2**: `Match category with Marketplace category`

This call allows you to associate a seller category to a marketplace category. This action needs to use "Get All Marketplace Category" to find the ID of the Marketplace category. This operation can also be performed directly in the Seller Center or during the creation of the category itself.

#### Parameters

*   `seller-api-prefix` (path, string, required)

#### Request body

Media type: `application/json`. Schema: `string`.

Type: `string`.

_Example: Create or update category_

```
Create or update category example:

{
  "Name": "Casa e Cozinha",
  "Atonit_Mktplace__Is_Deleted__c": false,
  "Atonit_Mktplace__Description__c": "Produtos para Casa e Cozinha",
  "Atonit_Mktplace__Full_Path__c": "Casa e Cozinha",
  "Atonit_Mktplace__Matched_Category__r": {
    "Atonit_Mktplace__Marketplace_Id__c": "electronics" }
}
```

_Example: Match category with Marketplace category_

```
Match category with Marketplace category example: 

{
  "Atonit_Mktplace__Matched_Category__r": {
    "Atonit_Mktplace__Marketplace_Id__c": "electronics" }
}
```

#### Responses

*   **200** OK
    
    Headers:
    
    *   `Date` (string)  
        Example: `Fri, 23 Apr 2021 17:14:16 GMT`.
    *   `Strict-Transport-Security` (string)  
        Example: `max-age=31536002; includeSubDomains`.
    *   `X-Content-Type-Options` (string)  
        Example: `nosniff`.
    *   `X-XSS-Protection` (string)  
        Example: `1; mode=block`.
    *   `X-Robots-Tag` (string)  
        Example: `none`.
    *   `Cache-Control` (string)  
        Example: `no-cache,must-revalidate,max-age=0,no-store,private`.
    *   `Sforce-Limit-Info` (string)  
        Example: `api-usage=1655/101002`.
    *   `Location` (number)  
        Example: `/services/data/v51.0/sobjects/Atonit_Mktplace__Category__c/a005Y00002HSIoCQAX`.
    *   `Content-Type` (string)  
        Example: `application/json;charset=UTF-8`.
    *   `Transfer-Encoding` (string)  
        Example: `chunked`.
    
    Media type: `application/json`. Schema: `object`.
    
    _Example_
    
    ```
    {
      "id": "a005Y00002HSIoCQAX",
      "success": true,
      "errors": [],
      "created": false
    }
    ```
    

### GET Query

`GET /services/data/v51.0/sobjects/Atonit_Mktplace__Category__c/Atonit_Mktplace__External_Id__c/{seller-api-prefix}-category-2`

Operation ID: `Query`. Tags: Category. Security: bearerAuth.

To look up information about categories, use the [Query](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_query.htm) resource of the main REST API from Salesforce and set the value of the `q` parameter to an SOQL query. The following example is included in the query parameters section of this page with a corresponding example in the responses section:

**Example 1 of 1**: `Get all Marketplace categories`

One piece of information that must be configured in a category is which marketplace category corresponds to it. This value must be one of the values from the marketplace (if none of them apply, contact the marketplace to check whether a new one can be inserted). This information can be uploaded via integration or using the categories match screen in the Seller Center.

In order to insert this relationship via integration, you must first request an export of the data to the marketplace or access the API directly and save the list. If the item limit is exceeded, pagination may be necessary, in which case please refer to the following [documentation](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_query.htm#retrieve_remaining_results_title).

#### Parameters

*   `q` (query, string)
    
    _Example: Get all Marketplace categories_
    
    ```
    SELECT FIELDS(ALL) FROM Atonit_Mktplace__Category__c WHERE  RecordType.Name = 'Marketplace Category' AND Atonit_Mktplace__Is_Storefront__c = TRUE LIMIT 200
    ```
    

#### Responses

*   **200** OK
    
    Headers:
    
    *   `Date` (string)  
        Example: `Mon, 26 Apr 2021 19:19:40 GMT`.
    *   `Strict-Transport-Security` (string)  
        Example: `max-age=31536002; includeSubDomains`.
    *   `X-Content-Type-Options` (string)  
        Example: `nosniff`.
    *   `X-XSS-Protection` (string)  
        Example: `1; mode=block`.
    *   `X-Robots-Tag` (string)  
        Example: `none`.
    *   `Cache-Control` (string)  
        Example: `no-cache,must-revalidate,max-age=0,no-store,private`.
    *   `Sforce-Limit-Info` (string)  
        Example: `api-usage=1372/101002`.
    *   `Content-Type` (string)  
        Example: `application/json;charset=UTF-8`.
    *   `Vary` (string)  
        Example: `Accept-Encoding`.
    *   `Content-Encoding` (string)  
        Example: `gzip`.
    *   `Transfer-Encoding` (string)  
        Example: `chunked`.
    
    Media type: `application/json`. Schema: `object`.
    
    _Example: Get all Marketplace categories_
    
    ```
    {
      "totalSize": 67,
      "done": true,
      "records": [
        {
          "Id": "a005Y00002HPaM6QAL",
          "Name": "iPod & MP3 Players",
          "CreatedDate": "2021-03-22T21:04:19.000+0000",
          "LastModifiedDate": "2021-04-12T18:05:29.000+0000",
          "Atonit_Mktplace__Description__c": "Shop Digital Media Players including iPods, Creative Zen, Sony & the latest from all the top brands, makes and models at Commerce Cloud.",
          "Atonit_Mktplace__Is_Deleted__c": false,
          "Atonit_Mktplace__Is_Storefront__c": true,
          "Atonit_Mktplace__Marketplace_Id__c": "electronics-digital-media-players",
          "Atonit_Mktplace__Full_Path__c": "Eletrônicos >> iPod & MP3 Players"
        },
        {
          "Id": "a005Y00002HPaM7QAL",
          "Name": "Gaming",
          "CreatedDate": "2021-03-22T21:04:19.000+0000",
          "LastModifiedDate": "2021-04-12T18:05:29.000+0000",
          "Atonit_Mktplace__Description__c": "Shop games and game consoles from Xbox, Xbox360, Playstation 2, Playstation 3, Game Cube, Wii, Playstation Portable and Nintento DS at Commerce Cloud.",
          "Atonit_Mktplace__Is_Deleted__c": false,
          "Atonit_Mktplace__Is_Storefront__c": true,
          "Atonit_Mktplace__Marketplace_Id__c": "electronics-gaming",
          "Atonit_Mktplace__Full_Path__c": "Eletrônicos >> Gaming"
        },
        {
          "Id": "a005Y00002HPaM8QAL",
          "Name": "GPS Navigation",
          "CreatedDate": "2021-03-22T21:04:19.000+0000",
          "LastModifiedDate": "2021-04-12T18:05:29.000+0000",
          "Atonit_Mktplace__Description__c": "Shop the latest in GPS units from Garmin and Tom Tom along with other brands, makes and models at Commerce Cloud.",
          "Atonit_Mktplace__Is_Deleted__c": false,
          "Atonit_Mktplace__Is_Storefront__c": true,
          "Atonit_Mktplace__Marketplace_Id__c": "electronics-gps-units",
          "Atonit_Mktplace__Full_Path__c": "Eletrônicos >> GPS Navigation"
        }
      ]
    }
    ```
    

### PATCH Create or Update Child Category

`PATCH /services/data/v51.0/sobjects/Atonit_Mktplace__Category__c/Atonit_Mktplace__External_Id__c/{seller-api-prefix}-category-2`

Operation ID: `Create or Update Child Category`. Tags: Category. Security: bearerAuth.

To create a category as a subcategory of another primary category, a parent category must be created. After this, it is possible to configure the parent when creating the subcategory by completing the field `Atonit_Mktplace__Parent_Category__r`, using the value of the External-ID to make the connection. The Full Path field is not required, but if completed, it will facilitate display of the full category path in the Seller Center.

#### Parameters

*   `seller-api-prefix` (path, string, required)

#### Request body

Media type: `application/json`. Schema: `object`.

_Example_

```
{
  "Name": "Ferramentas",
  "Atonit_Mktplace__Is_Deleted__c": false,
  "Atonit_Mktplace__Description__c": "Ferramentas de construção",
  "Atonit_Mktplace__Full_Path__c": "Casa e Cozinha >> Ferramentas",
  "Atonit_Mktplace__Parent_Category__r": {
    "Atonit_Mktplace__External_Id__c": "{{seller-api-prefix}}-category-1"
  },
  "Atonit_Mktplace__Matched_Category__r": {
    "Atonit_Mktplace__Marketplace_Id__c": "electronics-accessories"
  }
}
```

#### Responses

*   **200** OK
    
    Headers:
    
    *   `Date` (string)  
        Example: `Fri, 23 Apr 2021 17:16:06 GMT`.
    *   `Strict-Transport-Security` (string)  
        Example: `max-age=31536002; includeSubDomains`.
    *   `X-Content-Type-Options` (string)  
        Example: `nosniff`.
    *   `X-XSS-Protection` (string)  
        Example: `1; mode=block`.
    *   `X-Robots-Tag` (string)  
        Example: `none`.
    *   `Cache-Control` (string)  
        Example: `no-cache,must-revalidate,max-age=0,no-store,private`.
    *   `Sforce-Limit-Info` (string)  
        Example: `api-usage=1669/101002`.
    *   `Location` (number)  
        Example: `/services/data/v51.0/sobjects/Atonit_Mktplace__Category__c/a005Y00002HSIoMQAX`.
    *   `Content-Type` (string)  
        Example: `application/json;charset=UTF-8`.
    *   `Transfer-Encoding` (string)  
        Example: `chunked`.
    
    Media type: `application/json`. Schema: `object`.
    
    _Example_
    
    ```
    {
      "id": "a005Y00002HSIoMQAX",
      "success": true,
      "errors": [],
      "created": false
    }
    ```
    

### GET Get Category by ID

`GET /services/data/v51.0/sobjects/Atonit_Mktplace__Category__c/Atonit_Mktplace__External_Id__c/{seller-api-prefix}-category-2/get-category-by-id`

Operation ID: `Get Category by ID`. Tags: Category. Security: bearerAuth.

This call will upload all the available category information using the External ID as the key.

#### Parameters

*   `seller-api-prefix` (path, string, required)

#### Responses

*   **200** OK
    
    Headers:
    
    *   `Date` (string)  
        Example: `Fri, 23 Apr 2021 17:16:32 GMT`.
    *   `Strict-Transport-Security` (string)  
        Example: `max-age=31536002; includeSubDomains`.
    *   `X-Content-Type-Options` (string)  
        Example: `nosniff`.
    *   `X-XSS-Protection` (string)  
        Example: `1; mode=block`.
    *   `X-Robots-Tag` (string)  
        Example: `none`.
    *   `Cache-Control` (string)  
        Example: `no-cache,must-revalidate,max-age=0,no-store,private`.
    *   `Sforce-Limit-Info` (string)  
        Example: `api-usage=1670/101002`.
    *   `Last-Modified` (string)  
        Example: `Fri, 23 Apr 2021 17:16:06 GMT`.
    *   `Content-Type` (string)  
        Example: `application/json;charset=UTF-8`.
    *   `Vary` (string)  
        Example: `Accept-Encoding`.
    *   `Content-Encoding` (string)  
        Example: `gzip`.
    *   `Transfer-Encoding` (string)  
        Example: `chunked`.
    
    Media type: `application/json`. Schema: `object`.
    
    _Example_
    
    ```
    {
      "Id": "a005Y00002HSIoMQAX",
      "Name": "Ferramentas",
      "CreatedDate": "2021-04-22T17:14:59.000+0000",
      "LastModifiedDate": "2021-04-23T17:16:06.000+0000",
      "Atonit_Mktplace__Calculated_Marketplace_Id__c": null,
      "Atonit_Mktplace__Description__c": "Ferramentas de construção",
      "Atonit_Mktplace__Image_URL__c": null,
      "Atonit_Mktplace__Is_Deleted__c": false,
      "Atonit_Mktplace__Matched_Category__c": null,
      "Atonit_Mktplace__Parent_Category__c": "a005Y00002HSIoCQAX",
      "Atonit_Mktplace__Full_Path__c": "Casa e Cozinha >> Ferramentas",
      "Atonit_Mktplace__External_Id__c": "atonit-vitta-category-2"
    }
    ```