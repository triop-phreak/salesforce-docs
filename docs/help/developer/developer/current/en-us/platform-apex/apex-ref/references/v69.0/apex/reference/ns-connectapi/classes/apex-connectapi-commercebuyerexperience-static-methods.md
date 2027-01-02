---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e60f2c5eca2d2f51638703811ac20a433bd89cf737ef5fd5c5e206e121c2391f
title: CommerceBuyerExperience Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-commercebuyerexperience-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-commercebuyerexperience-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3b9150cee63194faa7f53742895d1137b9667c00275a1976f71c689e838880a
products:
  - Salesforce Platform
---

# CommerceBuyerExperience Class

Create, delete, or get commerce addresses. Get order delivery group, order item, order shipments, shipment items, and order summaries. Get adjustments for order items and order summaries.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CommerceBuyerExperience Methods

These methods are for `CommerceBuyerExperience`. All methods are static.

-   **[addOrderToCart(webstoreId, orderSummaryId, orderToCartInput)](#addordertocartwebstoreid-ordersummaryid-ordertocartinput)**  


    Add an order to a cart using a webstore order summary.

-   **[addOrderToCart(webstoreId, orderSummaryId, orderToCartInput, effectiveAccountId)](#addordertocartwebstoreid-ordersummaryid-ordertocartinput-effectiveaccountid)**  


    Add an order to a cart for a specific account using a webstore order summary.

-   **[calculateAdjustmentAggregates(webstoreId, orderSummaryIds)](#calculateadjustmentaggregateswebstoreid-ordersummaryids)**  


    Submit a job to calculate adjustment aggregates for a list of order summary IDs.

-   **[createCommerceAccountAddress(webstoreId, accountId, addressInput)](#createcommerceaccountaddresswebstoreid-accountid-addressinput)**  


    Create a Commerce account address for a webstore account. 

-   **[deleteCommerceAccountAddress(webstoreId, accountId, addressId)](#deletecommerceaccountaddresswebstoreid-accountid-addressid)**  


    Delete a Commerce account address for a webstore. 

-   **[getCommerceAccountAddress(webstoreId, accountId)](#getcommerceaccountaddresswebstoreid-accountid)**  


     Get a Commerce account address for a webstore. 

-   **[getCommerceAccountAddress(webstoreId, accountId, defaultOnly)](#getcommerceaccountaddresswebstoreid-accountid-defaultonly)**  


    Get Commerce account addresses for a webstore and account. 

-   **[getCommerceAccountAddress(webstoreId, accountId, defaultOnly, addressType, fields, pageToken, pageSize, sortOrder)](#getcommerceaccountaddresswebstoreid-accountid-defaultonly-addresstype-fields-pagetoken-pagesize-sortorder)**  


    Get Commerce account addresses for a webstore and account.

-   **[getCommerceAccountAddress(webstoreId, accountId, addressType, excludeUnsupportedCountries)](#getcommerceaccountaddresswebstoreid-accountid-addresstype-excludeunsupportedcountries)**  


    Get Commerce account addresses for a webstore and account.

-   **[getCommerceAccountAddress(webstoreId, accountId, defaultOnly, addressType, excludeUnsupportedCountries)](#getcommerceaccountaddresswebstoreid-accountid-defaultonly-addresstype-excludeunsupportedcountries)**  


    Get Commerce account addresses for a webstore and account.

-   **[getCommerceAccountAddress(webstoreId, accountId, defaultOnly, addressType, excludeUnsupportedCountries, fields, pageToken, pageSize, sortOrder)](#getcommerceaccountaddresswebstoreid-accountid-defaultonly-addresstype-excludeunsupportedcountries-fields-pagetoken-pagesize-sortorder)**  


    Get Commerce account addresses for a webstore and account.

-   **[getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId)](#getorderdeliverygroupsummarieswebstoreid-effectiveaccountid-ordersummaryid)**  


    Get order delivery group summaries.

-   **[getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId, pageSize)](#getorderdeliverygroupsummarieswebstoreid-effectiveaccountid-ordersummaryid-pagesize)**  


    Get order delivery group summaries.

-   **[getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId, pageParam)](#getorderdeliverygroupsummarieswebstoreid-effectiveaccountid-ordersummaryid-pageparam)**  


    Get a page of order delivery group summaries.

-   **[getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId, fields)](#getorderdeliverygroupsummarieswebstoreid-effectiveaccountid-ordersummaryid-fields)**  


    Get order delivery group summaries with specific fields.

-   **[getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId, pageParam, fields)](#getorderdeliverygroupsummarieswebstoreid-effectiveaccountid-ordersummaryid-pageparam-fields)**  


    Get a page of order delivery group summaries with specific fields.

-   **[getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId, fields, pageSize)](#getorderdeliverygroupsummarieswebstoreid-effectiveaccountid-ordersummaryid-fields-pagesize)**  


    Get order delivery group summaries with specific fields.

-   **[getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId, fields, sortParam)](#getorderdeliverygroupsummarieswebstoreid-effectiveaccountid-ordersummaryid-fields-sortparam)**  


    Get a sorted list of order delivery group summaries with specific fields.

-   **[getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId, fields, pageSize, sortParam)](#getorderdeliverygroupsummarieswebstoreid-effectiveaccountid-ordersummaryid-fields-pagesize-sortparam)**  


    Get a sorted list of order delivery group summaries with specific fields.

-   **[getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId)](#getorderitemsummarieswebstoreid-effectiveaccountid-ordersummaryid)**  


    Get order item summaries.

-   **[getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, pageSize)](#getorderitemsummarieswebstoreid-effectiveaccountid-ordersummaryid-pagesize)**  


    Get order item summaries.

-   **[getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId)](#getorderitemsummarieswebstoreid-effectiveaccountid-ordersummaryid-orderdeliverygroupsummaryid)**  


    Get order item summaries for a delivery group summary.

-   **[getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, pageSize)](#getorderitemsummarieswebstoreid-effectiveaccountid-ordersummaryid-orderdeliverygroupsummaryid-pagesize)**  


    Get order item summaries for a delivery group summary.

-   **[getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, pageParam)](#getorderitemsummarieswebstoreid-effectiveaccountid-ordersummaryid-orderdeliverygroupsummaryid-pageparam)**  


    Get a page of order item summaries for a delivery group summary.

-   **[getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, fields)](#getorderitemsummarieswebstoreid-effectiveaccountid-ordersummaryid-orderdeliverygroupsummaryid-fields)**  


    Get order item summaries for a delivery group summary with specific fields.

-   **[getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, fields, pageSize)](#getorderitemsummarieswebstoreid-effectiveaccountid-ordersummaryid-orderdeliverygroupsummaryid-fields-pagesize)**  


    Get order item summaries for a delivery group summary with specific fields.

-   **[getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, fields, pageParam)](#getorderitemsummarieswebstoreid-effectiveaccountid-ordersummaryid-orderdeliverygroupsummaryid-fields-pageparam)**  


    Get a page of order item summaries for a delivery group summary with specific fields.

-   **[getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, fields, sortParam)](#getorderitemsummarieswebstoreid-effectiveaccountid-ordersummaryid-orderdeliverygroupsummaryid-fields-sortparam)**  


    Get a sorted list of order item summaries for a delivery group summary with specific fields.

-   **[getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, fields, pageSize, sortParam)](#getorderitemsummarieswebstoreid-effectiveaccountid-ordersummaryid-orderdeliverygroupsummaryid-fields-pagesize-sortparam)**  


    Get a sorted page of order item summaries for a delivery group summary with specific fields.

-   **[getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, fields, pageParam, pageSize, sortParam, includeAdjustmentDetails)](#getorderitemsummarieswebstoreid-effectiveaccountid-ordersummaryid-orderdeliverygroupsummaryid-fields-pageparam-pagesize-sortparam-includeadjustmentdetails)**  


    Get a sorted page of order item summaries for a delivery group summary with specific fields and include adjustment details.

-   **[getOrderItemSummaryAdjustments(webstoreId, orderSummaryId, orderItemSummaryAdjustmentCollectionInput)](#getorderitemsummaryadjustmentswebstoreid-ordersummaryid-orderitemsummaryadjustmentcollectioninput)**  


    Get adjustments for order items.

-   **[getOrderItemSummaryAdjustments(webstoreId, orderSummaryId, orderItemSummaryAdjustmentCollectionInput, effectiveAccountId)](#getorderitemsummaryadjustmentswebstoreid-ordersummaryid-orderitemsummaryadjustmentcollectioninput-effectiveaccountid)**  


    Get adjustments for order items.

-   **[getOrderShipmentItems(webstoreId, shipmentId)](#getordershipmentitemswebstoreid-shipmentid)**  


    Get order shipment items.

-   **[getOrderShipmentItems(webstoreId, shipmentId, effectiveAccountId)](#getordershipmentitemswebstoreid-shipmentid-effectiveaccountid)**  


    Get order shipment items.

-   **[getOrderShipmentItems(webstoreId, shipmentId, effectiveAccountId, fields)](#getordershipmentitemswebstoreid-shipmentid-effectiveaccountid-fields)**  


    Get order shipment items with specific fields.

-   **[getOrderShipmentItems(webstoreId, shipmentId, effectiveAccountId, fields, pageToken, pageSize)](#getordershipmentitemswebstoreid-shipmentid-effectiveaccountid-fields-pagetoken-pagesize)**  


    Get a page of order shipment items with specific fields.

-   **[getOrderShipmentItems(webstoreId, shipmentId, effectiveAccountId, fields, pageToken, pageSize, sortOrder)](#getordershipmentitemswebstoreid-shipmentid-effectiveaccountid-fields-pagetoken-pagesize-sortorder)**  


    Get a sorted page of order shipment items.

-   **[getOrderShipments(webstoreId, orderSummaryId)](#getordershipmentswebstoreid-ordersummaryid)**  


    Get order shipments.

-   **[getOrderShipments(webstoreId, orderSummaryId, effectiveAccountId)](#getordershipmentswebstoreid-ordersummaryid-effectiveaccountid)**  


    Get order shipments.

-   **[getOrderShipments(webstoreId, orderSummaryId, effectiveAccountId, fields)](#getordershipmentswebstoreid-ordersummaryid-effectiveaccountid-fields)**  


    Get order shipments with specific fields.

-   **[getOrderShipments(webstoreId, orderSummaryId, effectiveAccountId, fields, pageSize, pageToken)](#getordershipmentswebstoreid-ordersummaryid-effectiveaccountid-fields-pagesize-pagetoken)**  


    Get a page of order shipments with specific fields.

-   **[getOrderShipments(webstoreId, orderSummaryId, effectiveAccountId, fields, pageSize, pageToken, sortOrder)](#getordershipmentswebstoreid-ordersummaryid-effectiveaccountid-fields-pagesize-pagetoken-sortorder)**  


    Get a sorted page of order shipments with specific fields.

-   **[getOrderSummaries(webstoreId)](#getordersummarieswebstoreid)**  


    Get order summaries.

-   **[getOrderSummaries(webstoreId, effectiveAccountId)](#getordersummarieswebstoreid-effectiveaccountid)**  


    Get order summaries.

-   **[getOrderSummaries(webstoreId, effectiveAccountId, fields)](#getordersummarieswebstoreid-effectiveaccountid-fields)**  


    Get order summaries with specific fields.

-   **[getOrderSummaries(webstoreId, effectiveAccountId, fields, pageSize, pageToken)](#getordersummarieswebstoreid-effectiveaccountid-fields-pagesize-pagetoken)**  


    Get a page of order summaries with specific fields.

-   **[getOrderSummaries(webstoreId, effectiveAccountId, fields, pageSize, pageToken, sortOrder)](#getordersummarieswebstoreid-effectiveaccountid-fields-pagesize-pagetoken-sortorder)**  


    Get a sorted page of order summaries with specific fields.

-   **[getOrderSummaries(webstoreId, effectiveAccountId, fields, pageSize, pageToken, sortOrder, earliestDate, latestDate)](#getordersummarieswebstoreid-effectiveaccountid-fields-pagesize-pagetoken-sortorder-earliestdate-latestdate)**  


    Get a sorted page of order summaries with specific fields within a specific date range.

-   **[getOrderSummaries(webstoreId, effectiveAccountId, fields, pageSize, pageToken, sortOrder, earliestDate, latestDate, ownerScoped)](#getordersummarieswebstoreid-effectiveaccountid-fields-pagesize-pagetoken-sortorder-earliestdate-latestdate-ownerscoped)**  


    Get a sorted page of order summaries with specific fields within a specific date range and scoped to orders owned by the context user.

-   **[getOrderSummaries(webstoreId, effectiveAccountId, fields, pageSize, pageToken, sortOrder, earliestDate, latestDate, ownerScoped, includeAdjustmentDetails)](#getordersummarieswebstoreid-effectiveaccountid-fields-pagesize-pagetoken-sortorder-earliestdate-latestdate-ownerscoped-includeadjustmentdetails)**  


    Get a sorted page of order summaries with specific fields within a specific date range and scoped to orders owned by the context user.

-   **[getOrderSummary(webstoreId, orderSummaryId, effectiveAccountId)](#getordersummarywebstoreid-ordersummaryid-effectiveaccountid)**  


    Get an order summary. 

-   **[getOrderSummary(webstoreId, orderSummaryId, effectiveAccountId, fields)](#getordersummarywebstoreid-ordersummaryid-effectiveaccountid-fields)**  


    Get an order summary with fields.

-   **[getOrderSummary(webstoreId, orderSummaryId, effectiveAccountId, fields, includeAdjustmentDetails)](#getordersummarywebstoreid-ordersummaryid-effectiveaccountid-fields-includeadjustmentdetails)**  


    Get an order summary with fields and include adjustment details.

-   **[getOrderSummaryAdjustments(webstoreId, orderSummaryId)](#getordersummaryadjustmentswebstoreid-ordersummaryid)**  


    Get adjustments for an order summary.

-   **[getOrderSummaryAdjustments(webstoreId, orderSummaryId, effectiveAccountId)](#getordersummaryadjustmentswebstoreid-ordersummaryid-effectiveaccountid)**  


    Get adjustments for an order summary.

-   **[lookupOrderSummary(webstoreId, effectiveAccountId, fields, excludeLineItems, excludeDeliveryGroups, excludeAdjustmentAggregates, excludeAdjustments, deliveryGroupId, orderSummaryLookupInput) (Developer Preview)](#lookupordersummarywebstoreid-effectiveaccountid-fields-excludelineitems-excludedeliverygroups-excludeadjustmentaggregates-excludeadjustments-deliverygroupid-ordersummarylookupinput-developer-preview)**  


    Look up details about an order summary for a guest shopper or a registered buyer using the effective account ID, requested fields, line items, delivery groups, adjustments aggregates, and adjustments.

-   **[lookupOrderSummary(webstoreId, effectiveAccountId, fields, orderSummaryLookupInput) (Developer Preview)](#lookupordersummarywebstoreid-effectiveaccountid-fields-ordersummarylookupinput-developer-preview)**  


    Look up details about an order summary for a guest shopper or a registered buyer using the effective account ID and requested fields.

-   **[lookupOrderSummary(webstoreId, effectiveAccountId, orderSummaryLookupInput) (Developer Preview)](#lookupordersummarywebstoreid-effectiveaccountid-ordersummarylookupinput-developer-preview)**  


    Look up details about an order summary for a guest shopper or a registered buyer using the effective account ID.

-   **[updateCommerceAccountAddress(webstoreId, accountId, addressId, addressInput)](#updatecommerceaccountaddresswebstoreid-accountid-addressid-addressinput)**  


     Update a Commerce account address for a webstore. 


### `addOrderToCart(webstoreId, orderSummaryId, orderToCartInput)`

Add an order to a cart using a webstore order summary.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderToCartResult addOrderToCart(String webstoreId, String orderSummaryId, ConnectApi.OrderToCartInput orderToCartInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _orderToCartInput_

    - : Type: [`ConnectApi.OrderToCartInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-order-to-cart.md)

      Input value indicating which cart the order should be added to.

#### Return Value

Type: [`ConnectApi.OrderToCartResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-to-cart-result.md)

### `addOrderToCart(webstoreId, orderSummaryId, orderToCartInput, effectiveAccountId)`

Add an order to a cart for a specific account using a webstore order summary.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderToCartResult addOrderToCart(String webstoreId, String orderSummaryId, ConnectApi.OrderToCartInput orderToCartInput, String effectiveAccountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _orderToCartInput_

    - : Type: [`ConnectApi.OrderToCartInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-order-to-cart.md)

      Input value indicating which cart the order should be added to.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

#### Return Value

Type: [`ConnectApi.OrderToCartResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-to-cart-result.md)

### `calculateAdjustmentAggregates(webstoreId, orderSummaryIds)`

Submit a job to calculate adjustment aggregates for a list of order summary IDs.

#### API Version

55.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryAdjustmentAggregatesAsyncOutput calculateAdjustmentAggregates(String webstoreId, ConnectApi.OrderSummaryAdjustmentAggregatesAsyncInput orderSummaryIds)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _orderSummaryIds_

    - : Type: [`ConnectApi.OrderSummaryAdjustmentAggregatesAsyncInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-order-summary-adjustment-aggregates-async.md)

      A `ConnectApi.OrderSummaryAdjustmentAggregatesAsyncInput` class with a list of order summary IDs.

#### Return Value

Type: [`ConnectApi.OrderSummaryAdjustmentAggregatesAsyncOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-adjustment-aggregates-async-output.md)

### `createCommerceAccountAddress(webstoreId, accountId, addressInput)`

Create a Commerce account address for a webstore account. 

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommerceAddressOutput createCommerceAccountAddress(String webstoreId, String accountId, ConnectApi.commerceAddressInput addressInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _accountId_

    - : Type: String

      ID of the account.

- _addressInput_

    - : Type: [`ConnectApi.commerceAddressInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-commerce-address.md)

      Information about the address you want to create.

#### Return Value

Type: [`ConnectApi.CommerceAddressOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-address-output.md)

### `deleteCommerceAccountAddress(webstoreId, accountId, addressId)`

Delete a Commerce account address for a webstore. 

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`public static Void deleteCommerceAccountAddress(String webstoreId, String accountId, String addressId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _accountId_

    - : Type: String

      ID of the account.

- _addressId_

    - : Type: String

      ID of the address.

#### Return Value

Type: Void

### `getCommerceAccountAddress(webstoreId, accountId)`

 Get a Commerce account address for a webstore. 

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommerceAddressCollection getCommerceAccountAddress(String webstoreId, String accountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _accountId_

    - : Type: String

      ID of the account.

#### Return Value

Type: [`ConnectApi.CommerceAddressCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-address-collection.md)

### `getCommerceAccountAddress(webstoreId, accountId, defaultOnly)`

Get Commerce account addresses for a webstore and account. 

#### API Version

You can get the default address by itself, or you can get all of the addresses for the account.

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommerceAddressCollection getCommerceAccountAddress(String webstoreId, String accountId, Boolean defaultOnly)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _accountId_

    - : Type: String

      ID of the account.

- _defaultOnly_

    - : Type: Boolean

      Indicate if you only want the default address (`true`) or all addresses for the account (`false`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.CommerceAddressCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-address-collection.md)

### `getCommerceAccountAddress(webstoreId, accountId, defaultOnly, addressType, fields, pageToken, pageSize, sortOrder)`

Get Commerce account addresses for a webstore and account.

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommerceAddressCollection getCommerceAccountAddress(String webstoreId, String accountId, Boolean defaultOnly, List<String> addressType, List<String> fields, String pageToken, Integer pageSize, ConnectApi.CommerceAddressSort sortOrder)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_accountId_**

Type: String

ID of the account.

**_defaultOnly_**

Type: Boolean

Indicate if you want only the default address (`true`) or all addresses for the account (`false`). The default value is `false`.

**_addressType_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

Type of address, for example, `Billing` or `Shipping`.

**_fields_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

A list of custom fields for the address.

**_pageToken_**

Type: String

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortOrder_**

Type: [`ConnectApi.CommerceAddressSort`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommerceaddresssort)

Sort order for Commerce addresses.

-   `CreatedDateAsc`—Sort in ascending order of created date.
-   `CreatedDateDesc`—Sort in descending order of created date.
-   `NameAsc`—Sort in ascending order of name.
-   `NameDesc`—Sort in descending order of name.

#### Return Value

Type: [`ConnectApi.CommerceAddressCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-address-collection.md)

### `getCommerceAccountAddress(webstoreId, accountId, addressType, excludeUnsupportedCountries)`

Get Commerce account addresses for a webstore and account.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommerceAddressCollection getCommerceAccountAddress(String webstoreId, String accountId, List<String> addressType, Boolean excludeUnsupportedCountries)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _accountId_

    - : Type: String

      ID of the account.

- _addressType_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Type of address, for example, `Billing` or `Shipping`.

- _excludeUnsupportedCountries_

    - : Type: Boolean

      Indicate if you want to retrieve all addresses (`false`) or only addresses of type Shipping that are in countries included in the store’s shipToCountries list (`true`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.CommerceAddressCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-address-collection.md)

### `getCommerceAccountAddress(webstoreId, accountId, defaultOnly, addressType, excludeUnsupportedCountries)`

Get Commerce account addresses for a webstore and account.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommerceAddressCollection getCommerceAccountAddress(String webstoreId, String accountId, Boolean defaultOnly, List<String> addressType, Boolean excludeUnsupportedCountries)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _accountId_

    - : Type: String

      ID of the account.

- _defaultOnly_

    - : Type: Boolean

      Indicate if you want only the default address (`true`) or all addresses for the account (`false`). The default value is `false`.

- _addressType_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Type of address, for example, `Billing` or `Shipping`.

- _excludeUnsupportedCountries_

    - : Type: Boolean

      Indicate if you want to retrieve all addresses (`false`) or only addresses of type Shipping that are in countries included in the store’s shipToCountries list (`true`). The default value is `false`.

#### Return Value

Type: [`ConnectApi.CommerceAddressCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-address-collection.md)

### `getCommerceAccountAddress(webstoreId, accountId, defaultOnly, addressType, excludeUnsupportedCountries, fields, pageToken, pageSize, sortOrder)`

Get Commerce account addresses for a webstore and account.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommerceAddressCollection getCommerceAccountAddress(String webstoreId, String accountId, Boolean defaultOnly, List<String> addressType, Boolean excludeUnsupportedCountries, List<String> fields, String pageToken, Integer pageSize, ConnectApi.CommerceAddressSort sortOrder)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_accountId_**

Type: String

ID of the account.

**_defaultOnly_**

Type: Boolean

Indicate if you want only the default address (`true`) or all addresses for the account (`false`). The default value is `false`.

**_addressType_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

Type of address, for example, `Billing` or `Shipping`.

**_excludeUnsupportedCountries_**

Type: Boolean

Indicate if you want to retrieve all addresses (`false`) or only addresses of type Shipping that are in countries included in the store’s shipToCountries list (`true`). The default value is `false`.

**_fields_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

A list of custom fields for the address.

**_pageToken_**

Type: String

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortOrder_**

Type: [`ConnectApi.CommerceAddressSort`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommerceaddresssort)

Sort order for Commerce addresses. Values are:

-   `CreatedDateAsc`—Sort in ascending order of created date.
-   `CreatedDateDesc`—Sort in descending order of created date.
-   `NameAsc`—Sort in ascending order of name.
-   `NameDesc`—Sort in descending order of name.

#### Return Value

Type: [`ConnectApi.CommerceAddressCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-address-collection.md)

### `getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId)`

Get order delivery group summaries.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderDeliveryGroupSummaryCollection getOrderDeliveryGroupSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made. If `null`, defaults to the account ID for the context user.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

#### Return Value

Type: [`ConnectApi.OrderDeliveryGroupSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-delivery-group-summary-collection.md)

### `getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId, pageSize)`

Get order delivery group summaries.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderDeliveryGroupSummaryCollection getOrderDeliveryGroupSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, Integer pageSize)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.OrderDeliveryGroupSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-delivery-group-summary-collection.md)

### `getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId, pageParam)`

Get a page of order delivery group summaries.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderDeliveryGroupSummaryCollection getOrderDeliveryGroupSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, String pageParam)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

#### Return Value

Type: [`ConnectApi.OrderDeliveryGroupSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-delivery-group-summary-collection.md)

### `getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId, fields)`

Get order delivery group summaries with specific fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderDeliveryGroupSummaryCollection getOrderDeliveryGroupSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, List<String> fields)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 15 order delivery group summary or order delivery method fields to display in the UI in each item row. For example, `fields=OrderDelivery​GroupSummary.DeliveryAddress, OrderDeliveryMethod.Name`.

#### Return Value

Type: [`ConnectApi.OrderDeliveryGroupSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-delivery-group-summary-collection.md)

### `getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId, pageParam, fields)`

Get a page of order delivery group summaries with specific fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderDeliveryGroupSummaryCollection getOrderDeliveryGroupSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, String pageParam, List<String> fields)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 15 order delivery group summary or order delivery method fields to display in the UI in each item row. For example, `fields=OrderDelivery​GroupSummary.DeliveryAddress, OrderDeliveryMethod.Name`.

#### Return Value

Type: [`ConnectApi.OrderDeliveryGroupSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-delivery-group-summary-collection.md)

### `getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId, fields, pageSize)`

Get order delivery group summaries with specific fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderDeliveryGroupSummaryCollection getOrderDeliveryGroupSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, List<String> fields, Integer pageSize)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made. If `null`, defaults to the account ID for the context user.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 15 order delivery group summary or order delivery method fields to display in the UI in each item row. For example, `fields=OrderDelivery​GroupSummary.DeliveryAddress, OrderDeliveryMethod.Name`.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.OrderDeliveryGroupSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-delivery-group-summary-collection.md)

### `getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId, fields, sortParam)`

Get a sorted list of order delivery group summaries with specific fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderDeliveryGroupSummaryCollection getOrderDeliveryGroupSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, List<String> fields, ConnectApi.OrderDeliveryGroupSummarySort sortParam)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_orderSummaryId_**

Type: String

ID of the order summary.

**_fields_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

List of up to 15 order delivery group summary or order delivery method fields to display in the UI in each item row. For example, `fields=OrderDelivery​GroupSummary.DeliveryAddress, OrderDeliveryMethod.Name`.

**_sortParam_**

Type: [`ConnectApi.OrderDeliveryGroupSummarySort`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiorderdeliverygroupsummarysort)

Sort order for order delivery group summaries. Values are:

-   `IdAsc`—Sorts by ID in ascending alphanumeric order (A–Z, 0–9).
-   `IdDesc`—Sorts by ID in descending alphanumeric order (Z–A, 9–0).

If `null`, `IdAsc` is the default sort order.

#### Return Value

Type: [`ConnectApi.OrderDeliveryGroupSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-delivery-group-summary-collection.md)

### `getOrderDeliveryGroupSummaries(webstoreId, effectiveAccountId, orderSummaryId, fields, pageSize, sortParam)`

Get a sorted list of order delivery group summaries with specific fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderDeliveryGroupSummaryCollection getOrderDeliveryGroupSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, List<String> fields, Integer pageSize, ConnectApi.OrderDeliveryGroupSummarySort sortParam)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_orderSummaryId_**

Type: String

ID of the order summary.

**_fields_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

List of up to 15 order delivery group summary or order delivery method fields to display in the UI in each item row. For example, `fields=OrderDelivery​GroupSummary.DeliveryAddress, OrderDeliveryMethod.Name`.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.OrderDeliveryGroupSummarySort`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiorderdeliverygroupsummarysort)

Sort order for order delivery group summaries. Values are:

-   `IdAsc`—Sorts by ID in ascending alphanumeric order (A–Z, 0–9).
-   `IdDesc`—Sorts by ID in descending alphanumeric order (Z–A, 9–0).

If `null`, `IdAsc` is the default sort order.

#### Return Value

Type: [`ConnectApi.OrderDeliveryGroupSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-delivery-group-summary-collection.md)

### `getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId)`

Get order item summaries.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderItemSummaryCollection getOrderItemSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

#### Return Value

Type: [`ConnectApi.OrderItemSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-item-summary-collection.md)

### `getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, pageSize)`

Get order item summaries.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderItemSummaryCollection getOrderItemSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, Integer pageSize)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.OrderItemSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-item-summary-collection.md)

### `getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId)`

Get order item summaries for a delivery group summary.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderItemSummaryCollection getOrderItemSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, String orderDeliveryGroupSummaryId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _orderDeliveryGroupSummaryId_

    - : Type: String

      ID of the order delivery group summary.

#### Return Value

Type: [`ConnectApi.OrderItemSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-item-summary-collection.md)

### `getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, pageSize)`

Get order item summaries for a delivery group summary.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderItemSummaryCollection getOrderItemSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, String orderDeliveryGroupSummaryId, Integer pageSize)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _orderDeliveryGroupSummaryId_

    - : Type: String

      ID of the order delivery group summary.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.OrderItemSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-item-summary-collection.md)

### `getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, pageParam)`

Get a page of order item summaries for a delivery group summary.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderItemSummaryCollection getOrderItemSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, String orderDeliveryGroupSummaryId, String pageParam)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _orderDeliveryGroupSummaryId_

    - : Type: String

      ID of the order delivery group summary.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

#### Return Value

Type: [`ConnectApi.OrderItemSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-item-summary-collection.md)

### `getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, fields)`

Get order item summaries for a delivery group summary with specific fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderItemSummaryCollection getOrderItemSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, String orderDeliveryGroupSummaryId, List<String> fields)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _orderDeliveryGroupSummaryId_

    - : Type: String

      ID of the order delivery group summary.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 15 order item summary or product fields to display in the UI in each item row.

#### Return Value

Type: [`ConnectApi.OrderItemSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-item-summary-collection.md)

### `getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, fields, pageSize)`

Get order item summaries for a delivery group summary with specific fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderItemSummaryCollection getOrderItemSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, String orderDeliveryGroupSummaryId, List<String> fields, Integer pageSize)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _orderDeliveryGroupSummaryId_

    - : Type: String

      ID of the order delivery group summary.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 15 order item summary or product fields to display in the UI in each item row.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.OrderItemSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-item-summary-collection.md)

### `getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, fields, pageParam)`

Get a page of order item summaries for a delivery group summary with specific fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderItemSummaryCollection getOrderItemSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, String orderDeliveryGroupSummaryId, List<String> fields, String pageParam)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _orderDeliveryGroupSummaryId_

    - : Type: String

      ID of the order delivery group summary.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 15 order item summary or product fields to display in the UI in each item row.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

#### Return Value

Type: [`ConnectApi.OrderItemSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-item-summary-collection.md)

### `getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, fields, sortParam)`

Get a sorted list of order item summaries for a delivery group summary with specific fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderItemSummaryCollection getOrderItemSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, String orderDeliveryGroupSummaryId, List<String> fields, ConnectApi.OrderItemSummarySort sortParam)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_orderSummaryId_**

Type: String

ID of the order summary.

**_orderDeliveryGroupSummaryId_**

Type: String

ID of the order delivery group summary.

**_fields_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

List of up to 15 order item summary or product fields to display in the UI in each item row.

**_sortParam_**

Type: [`ConnectApi.OrderItemSummarySort`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiorderitemsummarysort)

Sort order for order item summaries. Values are:

-   `IdAsc`—Sorts by ID in ascending alphanumeric order (A–Z, 0–9).
-   `IdDesc`—Sorts by ID in descending alphanumeric order (Z–A, 9–0).

If `null`, `IdAsc` is the default sort order.

#### Return Value

Type: [`ConnectApi.OrderItemSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-item-summary-collection.md)

### `getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, fields, pageSize, sortParam)`

Get a sorted page of order item summaries for a delivery group summary with specific fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderItemSummaryCollection getOrderItemSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, String orderDeliveryGroupSummaryId, List<String> fields, Integer pageSize, ConnectApi.OrderItemSummarySort sortParam)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_orderSummaryId_**

Type: String

ID of the order summary.

**_orderDeliveryGroupSummaryId_**

Type: String

ID of the order delivery group summary.

**_fields_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

List of up to 15 order item summary or product fields to display in the UI in each item row.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.OrderItemSummarySort`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiorderitemsummarysort)

Sort order for order item summaries. Values are:

-   `IdAsc`—Sorts by ID in ascending alphanumeric order (A–Z, 0–9).
-   `IdDesc`—Sorts by ID in descending alphanumeric order (Z–A, 9–0).

If `null`, `IdAsc` is the default sort order.

#### Return Value

Type: [`ConnectApi.OrderItemSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-item-summary-collection.md)

### `getOrderItemSummaries(webstoreId, effectiveAccountId, orderSummaryId, orderDeliveryGroupSummaryId, fields, pageParam, pageSize, sortParam, includeAdjustmentDetails)`

Get a sorted page of order item summaries for a delivery group summary with specific fields and include adjustment details.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderItemSummaryCollection getOrderItemSummaries(String webstoreId, String effectiveAccountId, String orderSummaryId, String orderDeliveryGroupSummaryId, List<String> fields, String pageParam, Integer pageSize, ConnectApi.OrderItemSummarySort sortParam, Boolean includeAdjustmentDetails)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_orderSummaryId_**

Type: String

ID of the order summary.

**_orderDeliveryGroupSummaryId_**

Type: String

ID of the order delivery group summary.

**_fields_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

List of up to 15 order item summary or product fields to display in the UI in each item row.

**_pageParam_**

Type: String

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.OrderItemSummarySort`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiorderitemsummarysort)

Sort order for order item summaries. Values are:

-   `IdAsc`—Sorts by ID in ascending alphanumeric order (A–Z, 0–9).
-   `IdDesc`—Sorts by ID in descending alphanumeric order (Z–A, 9–0).

If `null`, `IdAsc` is the default sort order.

**_includeAdjustmentDetails_**

Type: Boolean

Specifies whether to return adjustment details (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.OrderItemSummaryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-item-summary-collection.md)

### `getOrderItemSummaryAdjustments(webstoreId, orderSummaryId, orderItemSummaryAdjustmentCollectionInput)`

Get adjustments for order items.

#### API Version

53.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderItemSummaryAdjustmentCollection getOrderItemSummaryAdjustments(String webstoreId, String orderSummaryId, ConnectApi.OrderItemSummaryAdjustmentCollectionInput orderItemSummaryAdjustmentCollectionInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _orderItemSummaryAdjustmentCollectionInput_

    - : Type: [`ConnectApi.OrderItemSummaryAdjustmentCollectionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-order-item-summary-adjustment-collection.md)

      Collection of order item summaries to get adjustments for.

#### Return Value

Type: [`ConnectApi.OrderItemSummaryAdjustmentCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-item-summary-adjustment-collection.md)

### `getOrderItemSummaryAdjustments(webstoreId, orderSummaryId, orderItemSummaryAdjustmentCollectionInput, effectiveAccountId)`

Get adjustments for order items.

#### API Version

53.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderItemSummaryAdjustmentCollection getOrderItemSummaryAdjustments(String webstoreId, String orderSummaryId, ConnectApi.OrderItemSummaryAdjustmentCollectionInput orderItemSummaryAdjustmentCollectionInput, String effectiveAccountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _orderItemSummaryAdjustmentCollectionInput_

    - : Type: [`ConnectApi.OrderItemSummaryAdjustmentCollectionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-order-item-summary-adjustment-collection.md)

      Collection of order item summaries to get adjustments for.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

#### Return Value

Type: [`ConnectApi.OrderItemSummaryAdjustmentCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-item-summary-adjustment-collection.md)

### `getOrderShipmentItems(webstoreId, shipmentId)`

Get order shipment items.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderShipmentItemCollection getOrderShipmentItems(String webstoreId, String shipmentId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _shipmentId_

    - : Type: String

      ID of the shipment.

#### Return Value

Type: [`ConnectApi.OrderShipmentItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-shipment-item-collection.md)

### `getOrderShipmentItems(webstoreId, shipmentId, effectiveAccountId)`

Get order shipment items.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderShipmentItemCollection getOrderShipmentItems(String webstoreId, String shipmentId, String effectiveAccountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _shipmentId_

    - : Type: String

      ID of the shipment.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

#### Return Value

Type: [`ConnectApi.OrderShipmentItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-shipment-item-collection.md)

### `getOrderShipmentItems(webstoreId, shipmentId, effectiveAccountId, fields)`

Get order shipment items with specific fields.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderShipmentItemCollection getOrderShipmentItems(String webstoreId, String shipmentId, String effectiveAccountId, List<String> fields)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _shipmentId_

    - : Type: String

      ID of the shipment.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 15 additional shipment items, order item summary, and product fields to display in the UI in each item row.

#### Return Value

Type: [`ConnectApi.OrderShipmentItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-shipment-item-collection.md)

### `getOrderShipmentItems(webstoreId, shipmentId, effectiveAccountId, fields, pageToken, pageSize)`

Get a page of order shipment items with specific fields.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderShipmentItemCollection getOrderShipmentItems(String webstoreId, String shipmentId, String effectiveAccountId, List<String> fields, String pageToken, Integer pageSize)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _shipmentId_

    - : Type: String

      ID of the shipment.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 15 additional shipment items, order item summary, and product fields to display in the UI in each item row.

- _pageToken_

    - : Type: String

      Specifies the base64 encoded page token. Page tokens are returned as part of the response. If unspecified, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.OrderShipmentItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-shipment-item-collection.md)

### `getOrderShipmentItems(webstoreId, shipmentId, effectiveAccountId, fields, pageToken, pageSize, sortOrder)`

Get a sorted page of order shipment items.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderShipmentItemCollection getOrderShipmentItems(String webstoreId, String shipmentId, String effectiveAccountId, List<String> fields, String pageToken, Integer pageSize, ConnectApi.OrderShipmentItemSort sortOrder)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_shipmentId_**

Type: String

ID of the shipment.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_fields_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

List of up to 15 additional shipment items, order item summary, and product fields to display in the UI in each item row.

**_pageToken_**

Type: String

Specifies the base64 encoded page token. Page tokens are returned as part of the response. If unspecified, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortOrder_**

Type: [`ConnectApi.OrderShipmentItemSort`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiordershipmentitemsort)

Sort order for order shipment items. Values are:

-   `IdAsc`—Sorts by ID in ascending alphanumeric order (A–Z, 0–9).
-   `IdDesc`—Sorts by ID in descending alphanumeric order (Z–A, 9–0).

If unspecified, defaults to `IdAsc`.

#### Return Value

Type: [`ConnectApi.OrderShipmentItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-shipment-item-collection.md)

### `getOrderShipments(webstoreId, orderSummaryId)`

Get order shipments.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderShipmentCollection getOrderShipments(String webstoreId, String orderSummaryId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

#### Return Value

Type: [`ConnectApi.OrderShipmentCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-shipment-collection.md)

### `getOrderShipments(webstoreId, orderSummaryId, effectiveAccountId)`

Get order shipments.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderShipmentCollection getOrderShipments(String webstoreId, String orderSummaryId, String effectiveAccountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

#### Return Value

Type: [`ConnectApi.OrderShipmentCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-shipment-collection.md)

### `getOrderShipments(webstoreId, orderSummaryId, effectiveAccountId, fields)`

Get order shipments with specific fields.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderShipmentCollection getOrderShipments(String webstoreId, String orderSummaryId, String effectiveAccountId, List<String> fields)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 15 additional shipment and order delivery method fields to display in the UI in each item row.

#### Return Value

Type: [`ConnectApi.OrderShipmentCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-shipment-collection.md)

### `getOrderShipments(webstoreId, orderSummaryId, effectiveAccountId, fields, pageSize, pageToken)`

Get a page of order shipments with specific fields.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderShipmentCollection getOrderShipments(String webstoreId, String orderSummaryId, String effectiveAccountId, List<String> fields, Integer pageSize, String pageToken)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 15 additional shipment and order delivery method fields to display in the UI in each item row.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _pageToken_

    - : Type: String

      Specifies the base64 encoded page token. Page tokens are returned as part of the response. If unspecified, the first page is returned.

#### Return Value

Type: [`ConnectApi.OrderShipmentCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-shipment-collection.md)

### `getOrderShipments(webstoreId, orderSummaryId, effectiveAccountId, fields, pageSize, pageToken, sortOrder)`

Get a sorted page of order shipments with specific fields.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderShipmentCollection getOrderShipments(String webstoreId, String orderSummaryId, String effectiveAccountId, List<String> fields, Integer pageSize, String pageToken, ConnectApi.OrderShipmentSort sortOrder)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_orderSummaryId_**

Type: String

ID of the order summary.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_fields_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

List of up to 15 additional shipment and order delivery method fields to display in the UI in each item row.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_pageToken_**

Type: String

Specifies the base64 encoded page token. Page tokens are returned as part of the response. If unspecified, the first page is returned.

**_sortOrder_**

Type: [`ConnectApi.OrderShipmentSort`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiordershipmentsort)

Sort order for order shipments. Values are:

-   `ExpectedDeliveryDateAsc`—Sorts by the oldest expected delivery date.
-   `ExpectedDeliveryDateDesc`—Sorts by the most recent expected delivery date.
-   `ShipmentNumberAsc`—Sorts by shipment number in ascending order (0–9).
-   `ShipmentNumberDesc`—Sorts by shipment number in descending order (9–0).

If unspecified, defaults to `ShipmentNumberAsc`.

If you’re sorting by expected delivery date, make sure the expected delivery date is populated on your shipment records. A `null` value isn’t supported and results in an error.

#### Return Value

Type: [`ConnectApi.OrderShipmentCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-shipment-collection.md)

### `getOrderSummaries(webstoreId)`

Get order summaries.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryCollectionRepresentation getOrderSummaries(String webstoreId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

#### Return Value

Type: [`ConnectApi.OrderSummaryCollectionRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-collection.md)

### `getOrderSummaries(webstoreId, effectiveAccountId)`

Get order summaries.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryCollectionRepresentation getOrderSummaries(String webstoreId, String effectiveAccountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

#### Return Value

Type: [`ConnectApi.OrderSummaryCollectionRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-collection.md)

### `getOrderSummaries(webstoreId, effectiveAccountId, fields)`

Get order summaries with specific fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryCollectionRepresentation getOrderSummaries(String webstoreId, String effectiveAccountId, List<String> fields)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 35 additional order summary fields to display in the UI in each item row.

      These order summary fields are returned regardless of fields specified.

      -   `createdDate`
      -   `orderSummaryId`
      -   `orderNumber`
      -   `orderedDate`
      -   `ownerId`
      -   `status`
      -   `totalAmount`

#### Return Value

Type: [`ConnectApi.OrderSummaryCollectionRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-collection.md)

### `getOrderSummaries(webstoreId, effectiveAccountId, fields, pageSize, pageToken)`

Get a page of order summaries with specific fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryCollectionRepresentation getOrderSummaries(String webstoreId, String effectiveAccountId, List<String> fields, Integer pageSize, String pageToken)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 35 additional order summary fields to display in the UI in each item row.

      These order summary fields are returned regardless of fields specified.

      -   `createdDate`
      -   `orderSummaryId`
      -   `orderNumber`
      -   `orderedDate`
      -   `ownerId`
      -   `status`
      -   `totalAmount`

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _pageToken_

    - : Type: String

      Specifies the base64 encoded page token. Page tokens are returned as part of the response. If unspecified, the first page is returned.

#### Return Value

Type: [`ConnectApi.OrderSummaryCollectionRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-collection.md)

### `getOrderSummaries(webstoreId, effectiveAccountId, fields, pageSize, pageToken, sortOrder)`

Get a sorted page of order summaries with specific fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryCollectionRepresentation getOrderSummaries(String webstoreId, String effectiveAccountId, List<String> fields, Integer pageSize, String pageToken, ConnectApi.OrderSummarySortOrder sortOrder)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_fields_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

List of up to 35 additional order summary fields to display in the UI in each item row.

These order summary fields are returned regardless of fields specified.

-   `createdDate`
-   `orderSummaryId`
-   `orderNumber`
-   `orderedDate`
-   `ownerId`
-   `status`
-   `totalAmount`

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_pageToken_**

Type: String

Specifies the base64 encoded page token. Page tokens are returned as part of the response. If unspecified, the first page is returned.

**_sortOrder_**

Type: [`ConnectApi.OrderSummarySortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiordersummarysortorder)

Sort order for order summaries. Values are:

-   `CreatedDateAsc`—Sorts by the oldest created date.
-   `CreatedDateDesc`—Sorts by the most recent created date.
-   `OrderedDateAsc`—Sorts by the oldest ordered date.
-   `OrderedDateDesc`—Sorts by the most recent ordered date.

If unspecified, defaults to `OrderedDateDesc`.

If you’re sorting by ordered date, make sure the ordered date is populated on your order summary records. A `null` value isn’t supported and results in an error.

#### Return Value

Type: [`ConnectApi.OrderSummaryCollectionRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-collection.md)

### `getOrderSummaries(webstoreId, effectiveAccountId, fields, pageSize, pageToken, sortOrder, earliestDate, latestDate)`

Get a sorted page of order summaries with specific fields within a specific date range.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryCollectionRepresentation getOrderSummaries(String webstoreId, String effectiveAccountId, List<String> fields, Integer pageSize, String pageToken, ConnectApi.OrderSummarySortOrder sortOrder, String earliestDate, String latestDate)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_fields_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

List of up to 35 additional order summary fields to display in the UI in each item row.

These order summary fields are returned regardless of fields specified.

-   `createdDate`
-   `orderSummaryId`
-   `orderNumber`
-   `orderedDate`
-   `ownerId`
-   `status`
-   `totalAmount`

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_pageToken_**

Type: String

Specifies the base64 encoded page token. Page tokens are returned as part of the response. If unspecified, the first page is returned.

**_sortOrder_**

Type: [`ConnectApi.OrderSummarySortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiordersummarysortorder)

Sort order for order summaries. Values are:

-   `CreatedDateAsc`—Sorts by the oldest created date.
-   `CreatedDateDesc`—Sorts by the most recent created date.
-   `OrderedDateAsc`—Sorts by the oldest ordered date.
-   `OrderedDateDesc`—Sorts by the most recent ordered date.

If unspecified, defaults to `OrderedDateDesc`.

If you’re sorting by ordered date, make sure the ordered date is populated on your order summary records. A `null` value isn’t supported and results in an error.

**_earliestDate_**

Type: String

Oldest created or ordered date, depending on the `sortOrder` value, for order summaries to return. Results include any orders on and after this date..

**_latestDate_**

Type: String

Most recent created or ordered date, depending on the `sortOrder` value, for order summaries to return. Results include any orders before this date.

#### Return Value

Type: [`ConnectApi.OrderSummaryCollectionRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-collection.md)

### `getOrderSummaries(webstoreId, effectiveAccountId, fields, pageSize, pageToken, sortOrder, earliestDate, latestDate, ownerScoped)`

Get a sorted page of order summaries with specific fields within a specific date range and scoped to orders owned by the context user.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryCollectionRepresentation getOrderSummaries(String webstoreId, String effectiveAccountId, List<String> fields, Integer pageSize, String pageToken, ConnectApi.OrderSummarySortOrder sortOrder, String earliestDate, String latestDate, Boolean ownerScoped)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_fields_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

List of up to 35 additional order summary fields to display in the UI in each item row.

These order summary fields are returned regardless of fields specified.

-   `createdDate`
-   `orderSummaryId`
-   `orderNumber`
-   `orderedDate`
-   `ownerId`
-   `status`
-   `totalAmount`

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_pageToken_**

Type: String

Specifies the base64 encoded page token. Page tokens are returned as part of the response. If unspecified, the first page is returned.

**_sortOrder_**

Type: [`ConnectApi.OrderSummarySortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiordersummarysortorder)

Sort order for order summaries. Values are:

-   `CreatedDateAsc`—Sorts by the oldest created date.
-   `CreatedDateDesc`—Sorts by the most recent created date.
-   `OrderedDateAsc`—Sorts by the oldest ordered date.
-   `OrderedDateDesc`—Sorts by the most recent ordered date.

If unspecified, defaults to `OrderedDateDesc`.

If you’re sorting by ordered date, make sure the ordered date is populated on your order summary records. A `null` value isn’t supported and results in an error.

**_earliestDate_**

Type: String

Oldest created or ordered date, depending on the `sortOrder` value, for order summaries to return. Results include any orders on and after this date..

**_latestDate_**

Type: String

Most recent created or ordered date, depending on the `sortOrder` value, for order summaries to return. Results include any orders before this date.

**_ownerScoped_**

Type: Boolean

Specifies whether the results are scoped to orders owned by the context user (`true`) or to orders owned by and shared with the context user (`false`). If unspecified, defaults to `true`.

#### Return Value

Type: [`ConnectApi.OrderSummaryCollectionRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-collection.md)

### `getOrderSummaries(webstoreId, effectiveAccountId, fields, pageSize, pageToken, sortOrder, earliestDate, latestDate, ownerScoped, includeAdjustmentDetails)`

Get a sorted page of order summaries with specific fields within a specific date range and scoped to orders owned by the context user.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryCollectionRepresentation getOrderSummaries(String webstoreId, String effectiveAccountId, List<String> fields, Integer pageSize, String pageToken, ConnectApi.OrderSummarySortOrder sortOrder, String earliestDate, String latestDate, Boolean ownerScoped, Boolean includeAdjustmentDetails)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_fields_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

List of up to 35 additional order summary fields to display in the UI in each item row.

These order summary fields are returned regardless of fields specified.

-   `createdDate`
-   `orderSummaryId`
-   `orderNumber`
-   `orderedDate`
-   `ownerId`
-   `status`
-   `totalAmount`

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_pageToken_**

Type: String

Specifies the base64 encoded page token. Page tokens are returned as part of the response. If unspecified, the first page is returned.

**_sortOrder_**

Type: [`ConnectApi.OrderSummarySortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiordersummarysortorder)

Sort order for order summaries. Values are:

-   `CreatedDateAsc`—Sorts by the oldest created date.
-   `CreatedDateDesc`—Sorts by the most recent created date.
-   `OrderedDateAsc`—Sorts by the oldest ordered date.
-   `OrderedDateDesc`—Sorts by the most recent ordered date.

If unspecified, defaults to `OrderedDateDesc`.

If you’re sorting by ordered date, make sure the ordered date is populated on your order summary records. A `null` value isn’t supported and results in an error.

**_earliestDate_**

Type: String

Oldest created or ordered date, depending on the `sortOrder` value, for order summaries to return. Results include any orders on and after this date..

**_latestDate_**

Type: String

Most recent created or ordered date, depending on the `sortOrder` value, for order summaries to return. Results include any orders before this date.

**_ownerScoped_**

Type: Boolean

Specifies whether the results are scoped to orders owned by the context user (`true`) or to orders owned by and shared with the context user (`false`). If unspecified, defaults to `true`.

#### Return Value

- _includeAdjustmentDetails_

    - : Type: Boolean

      Specifies whether to fetch price adjustment details based on their type (`true`). If unspecified, defaults to `false`.

Type: [`ConnectApi.OrderSummaryCollectionRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-collection.md)

### `getOrderSummary(webstoreId, orderSummaryId, effectiveAccountId)`

Get an order summary. 

#### API Version

55.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryRepresentation getOrderSummary(String webstoreId, String orderSummaryId, String effectiveAccountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _effectiveAccount​Id_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

#### Return Value

Type: [`ConnectApi.OrderSummaryRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary.md)

### `getOrderSummary(webstoreId, orderSummaryId, effectiveAccountId, fields)`

Get an order summary with fields.

#### API Version

55.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryRepresentation getOrderSummary(String webstoreId, String orderSummaryId, String effectiveAccountId, List<String> fields)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 35 additional order summary fields to display in the UI in each item row.

      These order summary fields are returned regardless of fields specified.

      -   `createdDate`
      -   `orderSummaryId`
      -   `orderNumber`
      -   `orderedDate`
      -   `ownerId`
      -   `status`
      -   `totalAmount`

#### Return Value

Type: [`ConnectApi.OrderSummaryRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary.md)

### `getOrderSummary(webstoreId, orderSummaryId, effectiveAccountId, fields, includeAdjustmentDetails)`

Get an order summary with fields and include adjustment details.

#### API Version

55.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryRepresentation getOrderSummary(String webstoreId, String orderSummaryId, String effectiveAccountId, List<String> fields, Boolean includeAdjustmentDetails)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of up to 35 additional order summary fields to display in the UI in each item row.

      These order summary fields are returned regardless of fields specified.

      -   `createdDate`
      -   `orderSummaryId`
      -   `orderNumber`
      -   `orderedDate`
      -   `ownerId`
      -   `status`
      -   `totalAmount`

- _includeAdjustmentDetails_

    - : Type: Boolean

      Specifies whether to return adjustment details (`true`) or not (`false`). If unspecified, the default value is `false`.

#### Return Value

Type: [`ConnectApi.OrderSummaryRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary.md)

### `getOrderSummaryAdjustments(webstoreId, orderSummaryId)`

Get adjustments for an order summary.

#### API Version

53.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryAdjustmentCollection getOrderSummaryAdjustments(String webstoreId, String orderSummaryId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

#### Return Value

Type: [`ConnectApi.OrderSummaryAdjustmentCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-adjustment-collection.md)

### `getOrderSummaryAdjustments(webstoreId, orderSummaryId, effectiveAccountId)`

Get adjustments for an order summary.

#### API Version

53.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryAdjustmentCollection getOrderSummaryAdjustments(String webstoreId, String orderSummaryId, String effectiveAccountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _orderSummaryId_

    - : Type: String

      ID of the order summary.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

#### Return Value

Type: [`ConnectApi.OrderSummaryAdjustmentCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-adjustment-collection.md)

### `lookupOrderSummary(webstoreId, effectiveAccountId, fields, excludeLineItems, excludeDeliveryGroups, excludeAdjustmentAggregates, excludeAdjustments, deliveryGroupId, orderSummaryLookupInput)` (Developer Preview)

Look up details about an order summary for a guest shopper or a registered buyer using the effective account ID, requested fields, line items, delivery groups, adjustments aggregates, and adjustments.

#### API Version

**note:** This API is available as a developer preview. It isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands or tools.

58.0

#### Available to Guest Users

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryLookupOutput lookupOrderSummary(String webstoreId, String effectiveAccountId, List<String> fields, Boolean excludeLineItems, Boolean excludeDeliveryGroups, Boolean excludeAdjustmentAggregates, Boolean excludeAdjustments, String deliveryGroupId, ConnectApi.OrderSummaryLookupInput orderSummaryLookupInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made. If unspecified, defaults to the account ID for the context user or, for guest users, the guest buyer profile ID of the current store.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of specific fields, including custom fields, to return in the response along with default fields. For example, `OrderSummary.TotalAmount`, `OrderItemSummary.Quantity`, `Product2.Description`, `OrderDeliveryGroupSummary.GrandTotalAmount`, `OrderDeliveryMethod.Carrier`.

- _excludeLineItems_

    - : Type: Boolean

      Specifies whether to exclude line items from the response. If unspecified, the default value is `false`.

- _excludeDeliveryGroups_

    - : Type: Boolean

      Specifies whether to exclude delivery groups from the response. If unspecified, the default value is `false`.

- _excludeAdjustmentAggregates_

    - : Type: Boolean

      Specifies whether to exclude adjustment aggregates associated with an order summary. Adjustment aggregates include fields detailing promotional amounts by price, tax, and total. Aggregates are calculated asynchronously and results returned to the order summary. If unspecified, the default value is `false`.

- _excludeAdjustments_

    - : Type: Boolean

      Specifies whether to exclude adjustments associated with an order summary. Adjustments include promotional discounts. If unspecified, the default value is `false`.

- _deliveryGroupId_

    - : Type: String

      ID of the delivery group associated with the order summary.

- _orderSummaryLookupInput_

    - : Type: [`ConnectApi.OrderSummaryLookupInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-order-summary-lookup.md)

      Order summary lookup input representation.

#### Return Value

Type: [`ConnectApi.OrderSummaryLookupOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-lookup-output.md)

### `lookupOrderSummary(webstoreId, effectiveAccountId, fields, orderSummaryLookupInput)` (Developer Preview)

Look up details about an order summary for a guest shopper or a registered buyer using the effective account ID and requested fields.

#### API Version

**note:** This API is available as a developer preview. It isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands or tools.

58.0

#### Available to Guest Users

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryLookupOutput lookupOrderSummary(String webstoreId, String effectiveAccountId, List<String> fields, ConnectApi.OrderSummaryLookupInput orderSummaryLookupInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made. If unspecified, defaults to the account ID for the context user or, for guest users, the guest buyer profile ID of the current store.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of specific fields, including custom fields, to return in the response along with default fields. For example, `OrderSummary.TotalAmount`, `OrderItemSummary.Quantity`, `Product2.Description`, `OrderDeliveryGroupSummary.GrandTotalAmount`, `OrderDeliveryMethod.Carrier`.

- _orderSummaryLookupInput_

    - : Type: [`ConnectApi.OrderSummaryLookupInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-order-summary-lookup.md)

      Order summary lookup input representation.

#### Return Value

Type: [`ConnectApi.OrderSummaryLookupOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-lookup-output.md)

### `lookupOrderSummary(webstoreId, effectiveAccountId, orderSummaryLookupInput)` (Developer Preview)

Look up details about an order summary for a guest shopper or a registered buyer using the effective account ID.

#### API Version

**note:** This API is available as a developer preview. It isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands or tools.

58.0

#### Available to Guest Users

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryLookupOutput lookupOrderSummary(String webstoreId, String effectiveAccountId, ConnectApi.OrderSummaryLookupInput orderSummaryLookupInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made. If unspecified, defaults to the account ID for the context user or, for guest users, the guest buyer profile ID of the current store.

- _orderSummaryLookupInput_

    - : Type: [`ConnectApi.OrderSummaryLookupInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-order-summary-lookup.md)

      Order summary lookup input representation.

#### Return Value

Type: [`ConnectApi.OrderSummaryLookupOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-lookup-output.md)

### `updateCommerceAccountAddress(webstoreId, accountId, addressId, addressInput)`

 Update a Commerce account address for a webstore. 

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommerceAddressOutput updateCommerceAccountAddress(String webstoreId, String accountId, String addressId, ConnectApi.commerceAddressInput addressInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _accountId_

    - : Type: String

      ID of the account.

- _addressId_

    - : Type: String

      ID of the address.

- _addressInput_

    - : Type: [`ConnectApi.commerceAddressInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-commerce-address.md)

      Information about the address fields you want to update.

#### Return Value

Type: [ `ConnectApi.CommerceAddressOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-address-output.md)

