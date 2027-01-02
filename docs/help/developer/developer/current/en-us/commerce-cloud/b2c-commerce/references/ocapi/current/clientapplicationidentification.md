---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dd52018f7c2c57bb46b2ce4afd5cc6b5fd7bc2f88307e8350571e5144ed97d1
title: OCAPI Client Application Identification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/clientapplicationidentification.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/clientapplicationidentification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74d0c03d7aee06013b99cdc94af2a6f3d62eb26370d82db6bd5472f8937430f9
products:
  - B2C Commerce
---
# OCAPI Client Application Identification

The Open Commerce API requires that all client applications identify themselves using a client ID.

You can obtain a client ID in Account Manager as explained in Adding a client ID for the Open Commerce API. After you obtain an ID, verify that it’s enabled.




**note:** You can see a list of all client IDs in your organization by selecting **API Client** in the left navigation menu in Account Manager.

Include the client ID in every API request. It can be passed in several ways:

1.  For requests requiring an **Authorization:Bearer token**, the client ID is determined from the provided token:

    ```txt
    GET https://.../shop/v24_5/baskets
    Authorization:Bearer *token*
    ```

    1.  JWT: the _client ID_ is embedded within the token payload as the 'issuer' claim
    2.  OAuth: the _client ID_ is resolved from the Account Manager using the token

2.  You can pass a client ID in the `client_id` request parameter:

    ```txt
    GET https://example.com/dw/shop/v24_5/products/123456?client_id=[your_own_client_id]
    ```

3.  You can pass a client ID in the `x-dw-client-id` HTTP header:

    ```txt
    GET https://example.com/dw/shop/v24_5/products/123456
    x-dw-client-id:[your_own_client_id]
    ```

If more than one mechanism is used to provide a client ID, it’s resolved using the following order of precedence.

1.  Bearer token
2.  Request parameter
3.  HTTP Header

If you don’t provide a client ID, the server returns an HTTP status 400 (Bad Request).

**note:** Your client ID must be enabled in Account Manager. Because client IDs are cached for a time before being revalidated, when you enable or disable a client ID, its status doesn’t change immediately.
