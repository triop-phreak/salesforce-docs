---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b372f677f925a18507a57af9218fd402570a80fdab411821dfc9effe4f5ea616
title: Point of Sale API, SPI, and Webhook Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/retail-cloud/guides/retail-cloud-api-spi-webhook-specs.md
canonical_url: https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ae62f0cbeb9dca612e8c39e8f1a9f0d31de693a80a325ec1f87f3ac4b1a35c8
products:
  - Retail
---
# Point of Sale API, SPI, and Webhook Overview

Point of Sale supports common POS workflows with APIs, SPIs, and webhooks. It provides a set of APIs for merchants to provide, update, or read data in the Point of Sale system. Backend systems hook into these APIs to complete POS integration. Point of Sale SPIs provide extensibility and the opportunity to use external systems for POS workflows.

**note:** See [Point of Sale API Specifications](https://developer.salesforce.com/docs/commerce/retail-cloud/references/about-retail-cloud-api/about.html) for all Point of Sale APIs, SPIs, and webhooks.

## Prerequisites

- **Environment:** Used to determine URLs for OAuth2 and Point of Sale API. Possible values: Production, Staging
- **Point of Sale secret:** Used as header `PredictSpring-Secret` while calling Point of Sale API
- **x-api-key:** Used as header x-api-key while calling Point of Sale API
- **OAuth2 client ID:** Used for OAuth2 token generation
- **OAuth2 client secret:** Used for OAuth2 token generation

## Error Handling

See [Point of Sale SPI Error Handling](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-spi-error-handling.html).

## Application Programming Interface (API)

### Point of Sale API Summary

These tables list Point of Sale API endpoints and their usage descriptions.

#### CMS User Management

Create, search, update, and delete CMS users from Point of Sale.

| **API**                                   | **Description**                 |
| ----------------------------------------- | ------------------------------- |
| **GET**/merchant/{version}/users          | Retrieves all CMS users.        |
| **PUT**/merchant/{version}/users          | Updates a CMS user.             |
| **POST**/merchant/{version}/users         | Creates CMS users.              |
| **DELETE**/merchant/{version}/users       | Deletes a CMS user.             |
| **GET**/merchant/{version}/users/{userId} | Retrieves CMS user by `userID`. |

#### Inventory Management

Manage inventory in Point of Sale, including interactions related to cycle counts and receivings.

| **API**                                                       | **Description**                                                                                                                                      |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **POST**/merchant/{version}/ims/inventory/asn                 | Creates ASN in the Inventory Management System (IMS).                                                                                                |
| **PUT**/merchant/{version}/ims/inventory/cyclecount/cancel | Cancels a specified cycle count.                                                                                                                     |
| **POST**/merchant/{version}/ims/inventory/cyclecount/full  | Creates a full cycle count (a complete inventory of products in a store can be counted only through a full cycle count).                               |
| **POST**/merchant/{version}/ims/inventory/cyclecount/manual   | Creates a manual cycle count (allows counting of a specific set of products).                                                                        |
| **POST**/merchant/{version}/ims/inventory/cyclecount/partial  | Creates a partial cycle count for a particular group of products included in a category, brand, or other product attribute specified in the request. |

#### Notification

Send notifications directly to specific app users.

| **API**                                   | **Description**                                                                                                                                                                                                                                                                                                                                            |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **POST**/merchant/{version}/notifications | Schedules immediate notifications of certain events (for example, an order ships or a cart is abandoned) to send to one or more specified target devices. App users of target devices can be referenced in the API via installation ID or email address, which maps to an installation ID in Point of Sale if captured when the user logged in to the app. |

#### Product Management

Create, update, and delete products in Point of Sale.

| **API**                                | **Description**   |
| -------------------------------------- | ----------------- |
| **PUT**/merchant/{version}/products    | Updates products. |
| **POST**/merchant/{version}/products   | Creates products. |
| **DELETE**/merchant/{version}/products | Deletes products. |

#### Promotion Management

Create, update, retrieve, and delete promotions in Point of Sale.

| **API**                                                       | **Description**                                                                                 |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **GET**/merchant/{version}/promotions                         | Retrieves all promotions.                                                                       |
| **PUT**/merchant/{version}/promotions                         | Updates promotions.                                                                             |
| **POST**/merchant/{version}/promotions                        | Creates promotions.                                                                             |
| **GET**/merchant/{version}/promotions/download/report         | Downloads a report of all CMS-created promotions (inactive and active).                         |
| **POST**/merchant/{version}/promotions/upload                 | Uploads promotions via JSON file.                                                               |
| **GET**/merchant/{version}/promotions/{promotionId}           | Retrieves a promotion by its promotion ID.                                                      |
| **DELETE**/merchant/{version}/promotions/{promotionId}        | Deletes a promotion by its promotion ID.                                                        |
| **GET**/merchant /{version} /promotions /{promotionId} /supc  | Retrieves list of Single Use Promotion Codes (SUPC) in a promotion from Point of Sale.          |
| **PUT** /merchant /{version} /promotions /{promotionId} /supc | Updates the redemption status of SUPCs in a promotion that were redeemed by an external system. |
| **POST**/merchant/{version}/promotions/{promotionId}/supc     | Creates/sends new valid SUPCs in a promotion to Point of Sale.                                  |

#### Store Associate Management

Create, search, update, and deactivate store associates from Point of Sale.

| **API**                                             | **Description**                                                                                                                                |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **GET**/merchant/{version}/associates               | Retrieves active/inactive store associates based on query parameters `storeId` and `associateId`.                                              |
| **PUT**/merchant/{version}/associates               | Updates a store associate in Point of Sale.                                                                                                    |
| **POST**/merchant/{version}/associates              | Creates a store associate in Point of Sale.                                                                                                    |
| **DELETE**/merchant/{version}/associates            | Deactivates the store associate specified by the `associateId` query parameter. This method sets the `active` field on the associate to false. |
| **GET**/merchant/{version}/associates/{associateId} | Retrieves store associate details by `associateId`.                                                                                            |

#### Store Product Management

Manage store inventory.

| **API**                                                      | **Description**                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **PUT**/merchant/{version}/storeproducts                     | Updates store product details by updating item's list price, sale price, quantity and promo banner text.                                                                                                                                                                                                                                                                  |
| **GET**/merchant/{version}/storeproducts/inventory           | Returns store inventory details for queried store and product ID(s). This endpoint accepts multiple product or store IDs in a single call. <br>- `productIds`: (required): Comma-separated list of up to 20 product IDs.<br>- `storeIds`: Comma-separated list of up to 1,000 store IDs. If empty or null, defaults to all stores.                                        |
| **PUT**/merchant/{version}/storeproducts/inventory           | Updates store or E-comm inventory of products.                                                                                                                                                                                                                                                                                                                            |
| **POST**/merchant/{version}/storeproducts/inventory          | Creates store or E-comm inventory of products.<br>**Note:** This endpoint performs an incremental inventory upload to Point of Sale. For a full inventory, use a feed instead. For more information, see [Store Inventory & Pricing Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_store_inv_price.htm) in _Salesforce Help_. |
| **GET**/merchant/{version}/storeproducts/inventory/{storeId} | Provides the URL for a CSV file containing store inventory.                                                                                                                                                                                                                                                                                                               |

#### Order Management

Create, search, retrieve, and repost orders from Point of Sale.

| **API**                                      | **Description**                                                           |
| -------------------------------------------- | ------------------------------------------------------------------------- |
| **POST**/merchant/{version}/sa/orders        | Creates order data based on customer order data in payload.               |
| **POST**/merchant/{version}/sa/orders/repost | Reposts orders to an external system as specified by a list of order IDs. |
| **POST**/merchant/{version}/sa/orders/search | Searches and retrieves orders based on input parameters.                  |
| **GET**/merchant/{version}/sa/orders/{id}    | Retrieves order data based on order ID.                                   |

#### Fulfillment Order Management

Create, search, update, and cancel BOPIS (Buy Online, Pick Up in Store), BOFIS (Buy Online, Fulfill in Store), and ROPIS (Reserve Online, Pick Up in Store) orders in Point of Sale.

| **API** | **Description** |
| ------- | --------------- |
| **GET**/merchant/v1/sa/fulfillment/orders | Returns a paged list of BOPIS, BOFIS, and ROPIS orders for one store, filtered by status and fulfillment type. The response doesn't include customer personally identifiable information (PII). |
| **POST**/merchant/v1/sa/fulfillment/orders/bopis | Creates a BOPIS order and allocates inventory for store fulfillment. |
| **PUT**/merchant/v1/sa/fulfillment/orders/bopis/{orderId} | Updates specific fields of a BOPIS order, such as `lastPickupDate`. |
| **POST**/merchant/v1/sa/fulfillment/orders/{bopisOrderId}/stores/{storeId}/bopis/cancel | Cancels BOPIS items for a specific order and store. |
| **POST**/merchant/v1/sa/fulfillment/orders/bofis | Creates a BOFIS order and allocates inventory for store fulfillment. |
| **POST**/merchant/v1/sa/fulfillment/orders/{bofisOrderId}/stores/{storeId}/bofis/cancel | Cancels BOFIS items for a specific order and store. |
| **POST**/merchant/v1/sa/fulfillment/orders/ropis | Creates a ROPIS order and allocates inventory for store fulfillment. |
| **POST**/merchant/v1/sa/fulfillment/orders/{orderId}/stores/{storeId}/ropis/cancel | Cancels ROPIS items for a specific order and store. |

## Service Provider Interface (SPI)

SPIs are outbound API calls made from Point of Sale that expect a response from the customer system and alter the behavior of the transaction journey for an associate. On the merchant side, a web server listens to this API request and handles the call. In response, Point of Sale expects a full JSON response that updates cart or customer data (for example, Clienteling API and promotion calculation).

### Environments

To implement the Point of Sale SPI, provide both a staging (sandbox) environment for testing and a production environment.
Requests to the SPI APIs take these forms.

#### Staging


`https://<staging_path>/<api_version>/<api_path>?api_key={API_KEY}&<additional_request_parameters>`

Example:

`https://**staging.mycompany.com/spi**/1.0/customer/1234?api_key=ibafw4ehb2vhibdsih3vbadv`

#### Production


`https://<production_path>/<api_version>/<api_path>?api_key={API_KEY}&<additional_request_parameters>`

Example:

`https://**www.mycompany.com/spi**/1.0/customer/1234?api_key=zmcnv9lzjkxn2vcl8nzcx`

**note:** `api_version` is appended to the path for each request, and is based on the version of the Point of Sale SPI APIs that are implemented. `api_version` must be consistent across all API requests made to a particular SPI implementation. For example, you can make all requests with `api_version` 1.0 or 1.1, but not a mix of 1.0 and 1.1.

### Authentication

To implement the Point of Sale SPI, provide an authentication mechanism for accessing the SPI APIs with an API key. Point of Sale provides API keys (one for staging and one for production) to validate, and all SPI API requests contain an `api_key` request parameter.

If an invalid API key is supplied, the API responds with a `401 Unauthorized` response containing an empty response body.

##### Sample Request with Authentication

```bash
GET /customer/1234?api_key={API_KEY}
```

##### Sample Authentication Failure Response

```bash
HTTP/1.1 401 Unauthorized
{ }
```

### Configuration and Setup

1. In CMS, go to **Store Management** | **Integrations** | **Custom Connectors**.
2. Click **Create**.
3. For Connector Type, select **SPI**.
4. For Endpoint Name, select an endpoint. For example, **CREATE_CUSTOMER**.
5. Set the API Endpoint to an external endpoint for the SPI. For example, `https://sample/external/endpoint/to/create/customer`.
6. Select or enter the integration type. For example, **HTTP_POST**.
7. Set the header for the API in **JSON Headers**. Headers can be Content-Type or Authorization attributes (`clientId` or `password`). For example:

```json
Headers:{"Content-Type":"application/json","client_id":"myClientId", "client_secret":"myClientSecret"}
```

### NetSuite OAuth Setup

Point of Sale Custom Connection supports NetSuite OAuth authentication, ensuring secure access and synchronization of customer data while reducing the risk of authentication errors. This setup is configured directly in CMS.

**important:** Before proceeding, make sure that an ERP configuration is set up in CMS. Without this configuration, the SPI fails to process and results in an error within CMS.

1. In CMS, go to **Store Management** | **Integrations** | **Custom Connectors**.
2. Edit an existing configuration or create a new one.
3. Turn on **NetSuite OAuth** for the OAuth Config. This automatically retrieves the necessary OAuth credentials from the ERP configuration.
4. Save your changes.

![blobid0.png](https://developer.salesforce.com/docs/media/retail-cloud/blobid0.png)

### Define Custom Attributes

Define custom attributes to pass in a product's SPI response. For example, when integrating with the [Delivery Group SPI](https://developer.salesforce.com/docs/commerce/retail-cloud/references/delivery-group-spi?meta=Summary), define custom attributes in the `spiCustomProductAttributes` setting, and these attributes are included in the SPI response.

1. In CMS, go to **Store Management** | **Store Settings** | **Product**.
2. Go to **Merchant-specific product attributes to be provided in SPI request** (`spiCustomProductAttributes`) and enter a comma-separated list of case-insensitive attributes from the product collection (for example, `variantGroupId`, `salePrice`, `manufacturer`, `brand`).

![mceclip0b.png](https://developer.salesforce.com/docs/media/retail-cloud/mceclip0b.png)

### Headers Sent by Point of Sale

Point of Sale automatically injects these headers when the `populateNewCustomAPIHeaders` toggle is enabled.

**Toggle location (CMS):** Store Management | Store Settings | Search Settings | Advanced | Populate New Custom API Headers

When enabled, every request to the SPI provider includes these headers:

| Header | Description |
| ------ | ----------- |
| `x-merchant-id` | Merchant identifier (tenant) |
| `x-locale` | Locale code (for example, `en_US`, `en_GB`) |
| `x-store-id` | Store identifier where the search is performed |
| `x-register-id` | Register identifier |
| `x-associate-id` | Associate performing the search |

**important:** These headers are available only when the `populateNewCustomAPIHeaders` store setting is enabled. Without this setting, no contextual headers are sent.

### Point of Sale SPI Summary

These tables list Point of Sale SPIs and their usage descriptions.

#### Clienteling

Create, search, update, and retrieve details of a specific customer from an external system rather than from the Point of Sale system of record.

| **SPI**                                                        | **Details**                                                                                                                                                                                                                      |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **POST**/merchant/spi/sample/endpoint/sa/customers             | Creates a customer based on customer data entered in the POS<br><br>**Endpoint Name:** CREATE_CUSTOMER<br>**Integration Type:** HTTP_POST                                                                                        |
| **GET**/merchant/spi/sample/endpoint/sa/customers              | Retrieves customer's interaction history<br><br>**Endpoint Name:** CUSTOMER_INTERACTION_HISTORY<br>**Integration Type:** HTTP_GET<br><br>**Important:** This is a legacy custom connector. Do not use.                           |
| **PUT**/merchant/spi/sample/endpoint/sa/customers              | Updates an existing customer. The existing customer ID is provided under the object labeled 'profile.customerId'<br><br>**Endpoint Name:** UPDATE_CUSTOMER<br>**Integration Type:** HTTP_PUT                                     |
| **GET**/merchant/spi/sample/endpoint/sa/customers/{customerId} | Retrieves customer data based on the customer ID<br><br>**Endpoint Name:** GET_CUSTOMER<br>**Integration Type:** HTTP_GET                                                                                                        |
| **GET**/merchant/spi/sample/endpoint/sa/customers              | Retrieves customer's order history<br><br>**Endpoint Name:** GET_ORDER_LIST<br>**Integration Type:** HTTP_GET<br><br>**Important:** This is a legacy custom connector. Do not use.                                               |
| **GET**/merchant/spi/sample/endpoint/sa/customers              | Searches and retrieves customers based on the input parameters. For details and examples on utilizing this SPI, refer to SPI Customer Search Layout<br><br>**Endpoint Name:** SEARCH_CUSTOMERS<br>**Integration Type:** HTTP_GET |



**Customer Address**

**_Used to create, search, update, and delete a customer's address from an external system rather than from the Point of Sale system of record_**

| **SPI**                                                      | **Details**                                                                                                                                    |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **GET**/merchant/spi/sample/endpoint/sa /customer/address    | Retrieves a list of addresses for a customer by customer ID<br><br>**Endpoint Name:** GET_CUSTOMER_ADDRESSES<br>**Integration Type:** HTTP_GET |
| **PUT**/merchant/spi/sample/endpoint/sa /customer/address    | Updates a customer address by customer ID and address ID.<br><br>**Endpoint Name:** UPDATE_CUSTOMER_ADDRESS<br>**Integration Type:** HTTP_PUT     |
| **POST**/merchant/spi/sample/endpoint/sa /customer/address   | Adds a new address for a customer.<br><br>**Endpoint Name:** CREATE_CUSTOMER_ADDRESS<br>**Integration Type:** HTTP_POST                            |
| **DELETE**/merchant/spi/sample/endpoint/sa /customer/address | Deletes a customer address by customer ID and address ID.<br><br>**Endpoint Name:** DELETE_CUSTOMER_ADDRESS<br>**Integration Type:** HTTP_DELETE   |

**Fiscal**

**_Used to delegate fiscal operations to a merchant-provided fiscal service. For setup, see [Set Up Fiscal Integration Using SPI](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/fiscal-integration-via-spi.html)._**

| **SPI** | **Details** |
| ------- | ----------- |
| **POST**/merchant/spi/sample/endpoint/sa/fiscal/transaction | Fiscalizes SALE, RETURN, EXCHANGE, and DUPLICATE_PRINT transactions after they're completed. Returns a fiscal transaction ID.<br><br>**Endpoint Name:** FISCAL_SERVICE<br>**Integration Type:** Set automatically by CMS |
| **POST**/merchant/spi/sample/endpoint/sa/fiscal/controlTransaction | Notifies the fiscal service of non-sale fiscal events, such as LOGIN, LOGOUT, CASH_IN, CASH_OUT, and STORE_CLOSE.<br><br>**Endpoint Name:** FISCAL_SERVICE<br>**Integration Type:** Set automatically by CMS |
| **GET**/merchant/spi/sample/endpoint/sa/fiscal/health | Verifies that the fiscal service is available before POS processes fiscal operations. Returns `UP` or `DOWN`.<br><br>**Endpoint Name:** FISCAL_SERVICE<br>**Integration Type:** Set automatically by CMS |

**Inventory**

**_Used for retrieving inventory count of products online or in-store from an external system rather than from the Point of Sale system of record, and for reverting reserved inventory_**

| **SPI**                                                                                     | **Details**                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **POST**/merchant/spi/sample/endpoint/sa /inventoryService/revert                           | Reverts reserved inventory for the specified products in the provided cart. Implement this endpoint to ensure reserved inventory is properly reverted in scenarios such as a payment failure during checkout.<br><br>**Endpoint Name:** INVENTORY_SERVICE<br>**Integration Type:** HTTP_POST                |
| **POST**/merchant/spi/sample/endpoint/sa/inventory /to/check/inventory/from/external/system | Checks the external system for the availability of given products by checking their inventory count (online only, not applicable for in-store). The merchant receives the product ID or GTIN in the response.<br><br>**Endpoint Name:** ONLINE_ITEM_INVENTORY_CHECK<br>**Integration Type:** HTTP_POST                                                       |
| **POST**/merchant/spi/sample/endpoint /product/getInventoryOverview                         | Checks the external system for the availability of a given product. The response appears on the existing inventory overview widget, showing availability for all stores or a text indicating availability when a ZIP code is included in the request.<br><br>**Endpoint Name:** GET_PRODUCT_INVENTORY_OVERVIEW<br>**Integration Type:** HTTP_POST |

**Loyalty**

**_Used for retrieving loyalty points redeemed in a transaction and the available rewards for a customer._**

| **SPI**                                                    | **Details**                                                                                                                                                                                                                                                                                                                                            |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **POST**/merchant/spi/sample/endpoint/sa /getLoyaltyPoints | Retrieves the number of loyalty points redeemed in a transaction from an external system at the time of tendering, for printing on receipts.<br><br>**Important:** This applies only to orders placed by customers with loyalty profiles.<br><br>**Endpoint Name:** LOYALTY_POINTS_EARNED<br>**Integration Type:** HTTP_POST |
| **POST**/merchant/spi/sample/endpoint /reward/lookup       | Retrieves the available rewards for a customer that can be applied as a tender. Reward lookup is based on the Customer Account (`CustomerId`, Card Acquisition Token, and so on).<br><br>**Endpoint Name:** REWARD_LOOKUP<br>**Integration Type:** HTTP_POST                                                                                     |

**Orders**

**_Used to retrieve, search, and export orders from an external system rather than from the Point of Sale system of record_**

## Order SPIs

**important:** Starting in June 2024, Point of Sale updated the order SPIs. The JSON schema uses the transaction data model for exporting and importing store transactions, including sales, returns, and exchanges. For details, see [Point of Sale API Specifications](https://developer.salesforce.com/docs/commerce/retail-cloud/references/about-retail-cloud-api/about.html).

| SPI                                                                                              | Details                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **GET**/merchant/spi/sample/endpoint/sa/orders/to/get/order/from/external/system/{orderId}       | Fetches a specified order from an external system during BORIS flow with SPI as the order master for all orders. The merchant's system is expected to handle the return processing.<br><br>**Important:** If enabling delivery grouping with this SPI, you'll need to send "DeliveryGroup" list in the SPI response. Learn More<br><br>**Endpoint Name:** GET_ORDER_DETAIL<br>**Integration Type:** HTTP_GET | --> |
| **GET**/merchant/spi/sample/endpoint/sa/orders/to/get/order/from/external/system/{orderId}       | Fetches a specified order from an external system during BORIS flow with SPI as the order master for all orders. The merchant's system is expected to handle the return processing.<br><br>**Important:** If enabling delivery grouping with this SPI, you'll need to send "DeliveryGroup" list in the SPI response.<br><br>**Endpoint Name:** GET_ORDER_DETAIL<br>**Integration Type:** HTTP_GET            |
| **GET**/merchant/spi/sample/endpoint/sa/orders/to/get/boris/order/from/external/system/{orderId} | Fetches a specified order from an external system during BORIS flow with Point of Sale as the order master for in-store placed orders. The merchant's system is expected to handle the return processing.<br><br>**Endpoint Name:** BORIS_GET_ORDER_DETAIL<br>**Integration Type:** HTTP_GET                                                                                                                  |
| **POST**/merchant/spi/sample/endpoint/sa/orders/to/search/orders/from/external/system            | Searches orders from the merchant's system based on the provided filter criteria and then display it on the Order History screen of Point of Sale<br><br>**Endpoint Name:** SEARCH_ORDERS<br>**Integration Type:** HTTP_POST                                                                                                                                                                              |
| **POST**/merchant/spi/sample/endpoint/sa/orders/to/export/return/order/to/external/system        | Posts the sale transaction to the merchant's external system (for example, BORIS). This will also pull online orders if this endpoint is connected to a system that has online orders. The aim of this SPI is to provide an interface where merchants can choose what orders to send back.<br><br>**Endpoint Name:** RETURN<br>**Integration Type:** HTTP_POST                                               |



**Other**

**_Used to verify employee status, retrieve delivery/pickup dates, validate cart, etc._**

| **SPI**                                                                                                 | **Details**                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **POST**/merchant/spi/sample/endpoint/sa/cartValidation                                                 | Used to perform custom cart validations and can also be utilized to reserve inventory<br><br>**Endpoint Name:** CART_VALIDATION<br>**Integration Type:** HTTP_POST |
| **POST**/merchant/spi/sample/endpoint/sa/datetime/ slots/from/external/system                           | Retrieves delivery/pickup dates and time slots for applicable items in an order<br><br>**Endpoint Name:** DATE_PICKER<br>**Integration Type:** HTTP_POST           |
| **POST**/merchant/spi/sample/endpoint/sa/employee /verification/to/verify/employee/from/external/system | Verifies employee information when applying employee discounts on POS app<br><br>**Endpoint Name:** VERIFY_EMPLOYEE<br>**Integration Type:** HTTP_POST             |

**Visual Search**

**_Used to perform visual product search by sending an image to an external recognition provider and optionally refining results with filters, sorting, and pagination_**

| **SPI**                                                                    | **Details**                                                                                                                                                                                                                                                                                           |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **POST**/merchant/spi/sample/endpoint/spiVisualSearch/products/upload      | Uploads a captured image to an external provider for image recognition. Returns a `searchId` and a ranked list of matching product IDs. Optionally returns filters, sort options, and pagination.<br><br>**Endpoint Name:** VISUAL_SEARCH_UPLOAD<br>**Integration Type:** MULTIPART_FORM_POST                   |
| **POST**/merchant/spi/sample/endpoint/spiVisualSearch/products             | Refines visual search results by applying filters, sort criteria, or pagination to a previously uploaded image's result set (identified by `searchId`).<br><br>**Endpoint Name:** VISUAL_SEARCH<br>**Integration Type:** HTTP_POST                                                                   |

**Promotion Recommendation**

**_Used to retrieve promotion recommendations for a cart from the merchant's system_**

| **SPI** | **Details** |
| ------- | ----------- |
| **POST**/merchant/spi/sample/endpoint/sa/recommendation/promotion | Takes the cart ID and candidate products, and returns the promotion recommendations to show in the cart.<br><br>**Endpoint Name:** PROMOTION_RECOMMENDATION<br>**Integration Type:** HTTP_POST |

**Shipping Methods**

**_Used for receiving applicable shipping methods from an external system rather than from the Point of Sale system of record_**

| **SPI**                                                   | **Details**                                                                                                                                                                                                                                                                                           |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **POST**/merchant/spi/sample/endpoint/sa/shipping/methods | Merchant-provided SPI that takes in cart items that are marked for shipping/delivery, customerId, address, etc. as input and provides applicable shipping options<br><br>**Endpoint Name:** Dependent on the implementation and should be provided by the merchant<br>**Integration Type:** HTTP_POST |

**Taxes**

**_Used to calculate taxes, retrieve tax exemptions, and download tax rates_**

| **SPI**                                                               | **Details**                                                                                                                                     |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **POST**/merchant/spi/sample/endpoint/taxEngine/calculateTax          | Calculates the tax based on the rules defined in the merchant's system<br><br>**Endpoint Name:** TAX_SERVICE<br>**Integration Type:** HTTP_POST |
| **GET**/merchant/spi/sample/endpoint/taxEngine/downloadTaxRates       | Retrieves a list of tax rates to be used for offline transactions<br><br>**Endpoint Name:** TAX_SERVICE<br>**Integration Type:** HTTP_GET       |
| **POST**/merchant/spi/sample/endpoint/taxEngine/finalizeTaxSubmission | Used to finalize the taxes applied to sale transactions<br><br>**Endpoint Name:** TAX_SERVICE<br>**Integration Type:** HTTP_POST                |
| **GET**/merchant/spi/sample/endpoint/taxEngine/getTaxExemptions       | Retrieves a list of tax exemptions supported on the merchant's side<br><br>**Endpoint Name:** TAX_SERVICE<br>**Integration Type:** HTTP_GET     |

**Wishlist**

**_Used to retrieve and manage a customer's wishlist from a merchant-managed wishlist provider. The SPI returns product IDs only, and POS adds the product details._**

| **SPI** | **Details** |
| ------- | ----------- |
| **GET**/merchant/spi/sample/endpoint/sa/customer/{customerId}/wishlist | Retrieves a customer's wishlist as a list of product IDs.<br><br>**Endpoint Name:** WISHLIST<br>**Integration Type:** HTTP_GET (set automatically by POS) |
| **POST**/merchant/spi/sample/endpoint/sa/customer/{customerId}/wishlist | Adds one or more products to a customer's wishlist.<br><br>**Endpoint Name:** WISHLIST<br>**Integration Type:** HTTP_POST (set automatically by POS) |
| **DELETE**/merchant/spi/sample/endpoint/sa/customer/{customerId}/wishlist | Removes a product from a customer's wishlist. The product is passed as a query parameter.<br><br>**Endpoint Name:** WISHLIST<br>**Integration Type:** HTTP_DELETE (set automatically by POS) |

### SPI Order Export Endpoints

- For product details, there are two fields: `orderProductList` and `productList`. `orderProductList` contains a list of products sold, while `productList` is a subset (if there have been any returns or exchanges) that contains products sold with returned products and quantities removed or adjusted. For example, `productList` gives you the remaining products in the order that aren't returned. If mapping to an ERP system, use `orderProductList` and `returnProductList` instead of `productList` to simplify the ingestion logic.
- For fulfillment details, there are two fields: `omniFulfillmentType` and `fulfillmentType`. If mapping to an ERP system for cash/carry/charge, use `fulfillmentType` and `fulfillmentSubType` instead of `omniFulfillmentType`.

## Webhooks

Webhooks are _outbound_ API calls made from Point of Sale to an external system when specified events are triggered on POS.

### Configuration and Setup

1. In CMS, go to **Store Management** | **Integrations** | **Custom Connectors**.
2. Click **Create** in the upper right.
3. For **Connector Type**, select **Webhook**.
4. For **Endpoint Name**, select an endpoint (for example, **CREATE_CUSTOMER**).
5. For **API Endpoint**, provide an external endpoint for the webhook (for example, `https://sample/external/endpoint/to/create/customer`).
6. For **Integration Type**, select or enter the type of integration (for example, **HTTP_POST**).
7. For **JSON Headers**, provide the header for the API. Headers can be Content-Type or Authorization attributes (`clientId` or `password`). For example:

```
Headers:{"Content-Type":"application/json","client_id":"myClientId", "client_secret":"myClientSecret"}
```

### NetSuite OAuth Setup

Point of Sale Custom Connection supports NetSuite OAuth authentication, ensuring secure access and synchronization of customer data while reducing the risk of authentication errors. Configure this setup directly in CMS.

**important:** Before proceeding, make sure that an ERP configuration is set up in CMS. Without this configuration, the SPI fails to process and results in an error within CMS.

1. In CMS, go to **Store Management** | **Integrations** | **Custom Connectors**.
2. Edit an existing configuration or create a new one.
3. For **OAuth Config**, enable **NetSuite OAuth**. This automatically retrieves the necessary OAuth credentials from the ERP configuration.
4. Save your changes.

![blobid0a.png](https://developer.salesforce.com/docs/media/retail-cloud/blobid0a.png)

### Reposting Webhooks

You can manually repost failed webhook events in Point of Sale.

1. In CMS, go to **Store Management** | **Reporting and Analytics** | **Repost Failed Webhook Events**.
2. Search for the failed webhook event by configuring the search query parameters.
3. Click **View Details** to view the details of the payload inside the selected webhook event.
4. Click **Repost** to manually trigger a webhook event repost.

#### Point of Sale Webhook Summary

This table lists all available Point of Sale webhooks and their usage descriptions.

**E-Receipt**

_Used for sending order details for email purposes_

| **Webhook**      | **Details**                                                                                                                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Receive eReceipt | Instead of using Point of Sale email service, merchants can use their own email service by providing an endpoint to receive order details.<br><br>**Endpoint Name:** ERECEIPT_CUSTOMER<br>**Integration Type:** HTTP_POST |

**Inventory Events**

_Used for sending inventory data to an external system_

| **Webhook**                           | **Details**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Send inventory Transfer data          | **Endpoint Name:** Select one of the following values:<br>• INVENTORY_EXPORT_ASN<br>• INVENTORY_EXPORT_STS<br>• INVENTORY_EXPORT_RTV<br>• INVENTORY_EXPORT_CTS<br>• INVENTORY_EXPORT_BLD<br><br>**Events:** Select the subscribed event's data to be sent out, available events:<br>• ASN_RECEIVED_EVENT<br>• ASN_PARTIALLY_RECEIVED_EVENT<br>• ASN_RECEIVE_COMPLETED_EVENT<br><br>**Integration Type:** HTTP_POST<br><br>For a full list of events, see [Point of Sale API Specifications](https://developer.salesforce.com/docs/commerce/retail-cloud/references/about-retail-cloud-api/about.html) |
| Send inventory adjustment data        | **Endpoint Name:** INVENTORY_EXPORT_INA<br><br>**Events:**<br>• INVENTORY_ADJUSTMENT<br>• INVENTORY_BUCKET_ADJUSTMENT<br><br>**Integration Type:** HTTP_POST                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Send inventory bucket adjustment data | **Endpoint Name:** INVENTORY_EXPORT_INBA<br><br>**Events:** INVENTORY_BUCKET_ADJUSTMENT<br><br>**Integration Type:** HTTP_POST                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Send cycle count data                 | **Endpoint Name:** INVENTORY_EXPORT_CYC<br><br>**Events:** Select the subscribed event's data to be sent out, available events:<br>• CYC_COUNT_CREATED_EVENT<br>• CYC_COUNT_STARTED_EVENT<br>• CYC_COUNT_COMPLETED_EVENT<br>• CYC_COUNT_CANCELED_EVENT<br><br>**Integration Type:** HTTP_POST                                                                                                                                                                                                                                                                                                        |
| Send purchase order data              | **Endpoint Name:** INVENTORY_EXPORT_PO<br><br>**Events:** Select the subscribed event's data to be sent out, available events:<br>• PO_TRANSFER_STARTED_EVENT<br>• PO_TRANSFER_COMPLETED_EVENT<br>• PO_TRANSFER_ERRORED_EVENT<br><br>**Integration Type:** HTTP_POST                                                                                                                                                                                                                                                                                                                                 |
| Send sales data                       | Indicates that an item (or items) has been sold. When this event is triggered, the expectation is that the inventory for the specified item(s) should decrease.<br><br>**Endpoint Name:** SALE_INVENTORY<br>**Integration Type:** HTTP_POST                                                                                                                                                                                                                                                                                                                                                          |
| Send return data                      | Indicates that an item (or items) has been returned or exchanged. When this event is triggered, the inventory for the specific item(s) should increase or adjust in some manner if it's an exchange.<br><br>**Endpoint Name:** RETURN_INVENTORY<br>**Integration Type:** HTTP_POST                                                                                                                                                                                                                                                                                                                   |

**Orders**

_Used for sending order posting-related data to an external system_

| **Webhook**   | **Details**                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Export Sale   | Provides export details of sale transactions to an external system.<br><br>**Endpoint Name:** ORDER<br>**Integration Type:** HTTP_POST                                                                                                                                                                                                                                                                            |
| Order Update  | Provides export details of updated sale transactions to an external system.<br><br>**Endpoint Name:** ORDER_UPDATE<br>**Integration Type:** HTTP_POST                                                                                                                                                                                                                                                             |
| BOPIS Export  | Provides export details of Buy Online Pickup In Store (BOPIS) transactions to an external system.<br><br>**Endpoint Name:** BOPIS_EXPORT<br>**Integration Type:** HTTP_POST                                                                                                                                                                                                                                       |
| BOFIS Export  | Provides export details of Buy Online Fulfill In Store (BOFIS) transactions to an external system.<br><br>**Endpoint Name:** BOFIS_EXPORT<br>**Integration Type:** HTTP_POST                                                                                                                                                                                                                                      |
| ROPIS Export  | Provides export details of Reserve Online Pickup in Store (ROPIS) transactions to an external system.<br><br>**Endpoint Name:** ROPIS_EXPORT<br>**Integration Type:** HTTP_POST                                                                                                                                                                                                                                   |
| Return Export | Posts the sale transaction to the merchant's external system (for example, BORIS). This also pulls online orders if this endpoint is connected to a system that has online orders. This SPI provides an interface where merchants can choose what orders to send back.<br><br>**Learn More:** Return Export Documentation<br><br>**Endpoint Name:** RETURN<br>**Integration Type:** HTTP_POST |



**Others**

_Used for sending non-categorized data (for example, void carts) to an external system_

| **Webhook**          | **Details**                                                                                                                                                                                                                                                                                                                                          |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Void Cart            | Provides real-time details when a cart is voided, which can be used to store and refer to in Loss Prevention audits.<br><br>**Endpoint Name:** VOID_CART<br>**Integration Type:** HTTP_POST<br><br>**Note:** When the app is in offline mode, voided carts are queued and pushed to Point of Sale services once the app regains online connectivity. |
| Suspend Cart         | Provides real-time details when a cart is suspended, which can be used to store and refer to in Loss Prevention audits.<br><br>**Endpoint Name:** SUSPEND_CART<br>**Integration Type:** HTTP_POST                                                                                                                                                    |
| Register Crashes     | Provides real-time details of register crashes, covering: relevant app, device, and store information such as version numbers, OS, device model, store and register IDs, installation ID, environment, and region.<br><br>**Endpoint Name:** POS_CRASH_DATA<br>**Integration Type:** HTTP_POST                                                       |
| Register Vitals      | Provides real-time details of register vitals, covering: network connectivity, associate sign-in/out, peripheral device status and connectivity, order syncs, and offline data feed syncs.<br><br>**Endpoint Name:** POS_VITALS<br>**Integration Type:** HTTP_POST                                                                                   |
| Monitor Integrations | Provides real-time monitoring of integration health, covering: SPI and webhook errors (HTTP 4xx/5xx), latency threshold breaches, and overall performance issues.<br><br>**Endpoint Name:** EXPORT_MONITORING_EVENTS<br>**Integration Type:** HTTP_POST or HTTP_PUT                                                                                  |

## Frequently Asked Questions (FAQs)

**The API spec schema indicates that dates are represented with an integer data type. What is the expected date format we should use when passing dates to the API? Additionally, can you provide a sample date along with its transformed value as an example?**

Dates are expected in epoch times, represented as integers (measured in milliseconds). Epoch time is the number of milliseconds that have elapsed since January 1, 1970, 00:00:00 UTC. See example:

- Example Date: 2023-01-15 08:30:00
- Epoch Time (in milliseconds): 1642246200000

See example with `currentLoyaltyProfile.currentTier.expiryDate`:

```json
"loyaltyProfile": {
  "currentTier": {
    "expiryDate": 1703782830000
  }
},
```

**Can Multi-Region Feeds Be Managed Through the Product API?**



The platform supports Multi-Region Feeds, allowing the primary region to run the product feed while enabling other countries to inherit the product metadata, with specific pricing and sizing data provided for each country. However, this capability doesn't extend directly through the Product API.

- For Multi-Region Pricing Updates: There's no dedicated pricing API. For multi-region operations, pricing updates must be conducted through the CMS feed mechanism, allowing for regional-level adjustments.

- For Single-Region Pricing Updates: In a single-region setup, the Product API can update pricing information. However, for multi-region scenarios, the Product API lacks a `region` field in its specifications (as observed in this guide).

- Workaround for Pricing Updates: Given the absence of a pricing API, pricing information must be included within POST and PUT calls when managing product data. If operating with a single instance per region, the Product API can facilitate pricing updates effectively.

**Do you offer GraphQL for precise querying?**

GraphQL isn't available externally. It's used exclusively for the POS app and CMS, and isn't accessible to customers via the API specification.

**How can I search by credit card number using the search order SPI?**

To search by credit card number using the search order SPI, map the card number to the appropriate fields in the payload. Include the card number under the payment card section. HotWax then reads this information, searches for orders, and returns the results.

**Does Point of Sale support query parameters for all SPIs?**

No, Point of Sale doesn't support dynamically populating query parameters. However, you can set up endpoints with static query parameters.

When Point of Sale calls an endpoint, it uses the provided URL exactly as configured. This means that merchants can receive the configured locale (for example, `cb-en-us`) and store type (for example, `stores`) as part of the URL. No special handling or logic is applied to these static query parameters — the URL is called as-is.

If merchants are comfortable with the static nature of the query parameters, they can configure them accordingly. This allows them to add conditional processing on their side. Additionally, merchants can use static query parameters to receive authentication codes.

**note:** Dynamically populating query parameters isn't supported.

**For all SPIs, when error fields are returned with a 200 HTTP response code, should non-nullable fields still be included in the response? For example, in the customer detail API response, the `loyaltyProfile` field is not nullable and the `profile` field, while nullable, is required. Please confirm the expected behavior.**

Non-nullable fields or any fields not needed in the response should be left out of the response entirely. Instead of inserting a null value for any field not being passed, exclude the field from the response.

**In scenarios where a resource is not found and you'd normally return a 404 status, should you return a 200 with error fields populated instead? For instance, if an associate tries to look up a return item based on a registry ID, and the registry ID is invalid, should you return a 200 with an error message instead of a 404?**

If returning a 200 status code in a scenario with an empty result string and an error message, Point of Sale displays no results and the error message. If returning a 400 status code, a generic error message is displayed in the app, and the specific error message is captured in the logs.

**What is the expected response payload for the order webhook when the status code indicates success? What HTTP status code should I return, and what values should be included in the response fields as indicated in the Swagger documentation?**

The current schema doesn't indicate any required fields. As of now, only a status code response is expected.

**If the Address SPI is set up, does the POS always trigger the endpoint and disregard the data in the customer SPI addressList object?**

The POS uses the `POST` address SPI (`CREATE_CUSTOMER_ADDRESS`) to add an address from the cart's **Select Shipping Address** screen. Once the address is added, the POS relies on the `addressList` provided by `CREATE_CUSTOMER_ADDRESS` for the checkout process.

**What triggers an Order to flow into the Repost Failed Webhook Report?**

An order is categorized as a failure and appears in the Repost Failed Webhook report if specific criteria are met during the order export process:

1. **HTTP Response Status Code:** The order export fails if the HTTP response status code is in the 4xx or 5xx range, indicating a client or server error.
2. **HTTP Response Payload:** Even with a successful HTTP status code in the 2xx range, the order export is still considered a failure if the response payload includes either or both of these attributes:
   - `errorMessage`
   - `errorCode`
   - **Example:** If the HTTP status code is 200, but the payload contains an error message like the following, the order is marked as a failure:

**Is the eReceipt webhook queued in offline mode so that it can be sent once the POS returns to online mode?**  
The eReceipt webhook is triggered when the app calls the eReceipt API. No emails are sent when an order is synced. However, if automatic receipt emails are configured in the store settings, eReceipts are sent for all orders, even in offline mode. Currently, no customer has automatic receipt emails enabled.

**What happens if automatic eReceipts are enabled in offline mode?**  
If automatic eReceipt emails are configured, the system generates and sends eReceipts during offline sync for every transaction. In this case, remove the email CTA from the order confirmation layout.

**Which settings should be enabled to ensure eReceipts are sent automatically in both online and offline modes?**  
Enable these settings in CMS:

- `sendOrderConfirmationEmailAutomatically`
- `sendRefundEmailAutomatically`
- `HideReceiptEmailShare`

**note:** There's no option to send an email only when requested by the customer in offline mode once these settings are enabled.
