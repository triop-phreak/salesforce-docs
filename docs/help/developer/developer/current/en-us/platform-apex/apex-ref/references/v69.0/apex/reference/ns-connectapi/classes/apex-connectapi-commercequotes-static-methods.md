---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fc86c6e5acd2fcb70105962dfeb47ffdf9714caa4ee083370918870f0fad99d
title: CommerceQuotes Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-commercequotes-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-commercequotes-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d6df60b2e701caa686f1418d6e7fe43a12cc2278819adde99147e9301acb217
products:
  - Salesforce Platform
---

# CommerceQuotes Class



## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CommerceQuotes Methods

These methods are for `CommerceQuotes`. All methods are static.

-   **[updateQuote(webstoreId, quoteId, updateQuoteInput)](#updatequotewebstoreid-quoteid-updatequoteinput)**  


    Initiate a quote renegotiation or decline a quote.

-   **[getQuoteDetail(webstoreId, quoteId, effectiveAccountId, fields)](#getquotedetailwebstoreid-quoteid-effectiveaccountid-fields)**  


    Get quote details associated with a specified account.

-   **[getQuotes(webstoreId, effectiveAccountId, fields, sortParam, pageSize, pageToken, earliestDate, latestDate)](#getquoteswebstoreid-effectiveaccountid-fields-sortparam-pagesize-pagetoken-earliestdate-latestdate)**  


    Get all quotes associated with a specified account.

-   **[createQuoteFromProduct(webstoreId, productId, createQuoteFromProductInput)](#createquotefromproductwebstoreid-productid-createquotefromproductinput)**  


    Create a quote from a product.


### `updateQuote(webstoreId, quoteId, updateQuoteInput)`

Initiate a quote renegotiation or decline a quote.

This method initiates negotiation only when the quote status is Approved, as triggered by the Renegotiate or Decline action on the My Quotes page of the B2B storefront.

Updates quote status based on user action, changing Approved quotes back to Draft for renegotiation while saving comments, or setting status to Denied for rejected quotes.

#### API Version

67.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.UpdateQuoteOutput updateQuote(String webstoreId, String quoteId, ConnectApi.updateQuoteInput updateQuoteInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore

- _quoteId_

    - : Type: String

      ID of the quote whose status is to be updated.

- _updateQuoteInput_

    - : Type: [`ConnectApi.updateQuoteInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-update-quote.md)

      Representation for updating the quote status and optionally creating an associated note.

#### Return Value

Type: [`ConnectApi.UpdateQuoteOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-update-quote-output.md)

### `getQuoteDetail(webstoreId, quoteId, effectiveAccountId, fields)`

Get quote details associated with a specified account.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommerceQuoteDetail getQuoteDetail(String webstoreId, String quoteId, String effectiveAccountId, String fields)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the web store.

- _quoteId_

    - : Type: String

      ID of the quote.

- _effectiveAccountId_

    - : Type: String

      User account ID used to retreive associated quote details.

- _fields_

    - : Type: String

      List of fields to include in the response. Supports fields from the objects, including [Quote](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quote.htm), [Quote Line Item](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quotelineitem.htm), and [Product2](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_product2.htm).

#### Return Value

Type: [`ConnectApi.CommerceQuoteDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-quote-detail.md)

### `getQuotes(webstoreId, effectiveAccountId, fields, sortParam, pageSize, pageToken, earliestDate, latestDate)`

Get all quotes associated with a specified account.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommerceQuoteCollection getQuotes(String webstoreId, String effectiveAccountId, String fields, ConnectApi.CommereQuotesSortOrder sortParam, Integer pageSize, String pageToken, String earliestDate, String latestDate)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      User account ID used to retreive associated quotes.

- _fields_

    - : Type: String

      List of fields to include in the response. Supports fields from the objects, including [Quote](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quote.htm), [Quote Line Item](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quotelineitem.htm), and [Product2](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_product2.htm).

- _sortParam_

    - : Type: `ConnectApi.CommereQuotesSortOrder`

      Sort order for quotes. Valid values:

      -   CreatedDateAsc—Sorts by the oldest created date.
      -   CreatedDateDesc—Sorts by the most recent created date.

- _pageSize_

    - : Type: Integer

      Number of items per page. Valid values are from 1 through 200. The default value is 25.

- _pageToken_

    - : Type: String

      Base64 encoded page token to use to view a page of information. Page tokens are pageToken String returned as part of the response, such as currentPageToken or nextPageToken. If you don’t specify a value, the first page is returned.

- _earliestDate_

    - : Type: String

      ISO 8601 date string for the oldest date from which to get quote records. Return quotes created on or after this date. Valid format: yyyy-MM-dd'T'HH:mm:ss.SSSZ.

- _latestDate_

    - : Type: String

      ISO 8601 date string for the most recent date from which to get quote records. Return quotes created before this date. Valid format: yyyy-MM-dd'T'HH:mm:ss.SSSZ.

#### Return Value

Type: [`ConnectApi.CommerceQuoteCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-quote-collection.md)

### `createQuoteFromProduct(webstoreId, productId, createQuoteFromProductInput)`

Create a quote from a product.

This method creates a new quote from a product on the Product Display Pages (PDP) in a B2B storefront. It creates a temporary (secondary) cart to process the request. It converts the product details into quote line items based on the specified product ID and quantity. After processing, the secondary cart is deleted, regardless of whether the API call succeeds or fails.

Supported product types by license:

-   Simple products—Supported with B2B Commerce Only or B2B Commerce and Revenue Cloud licenses.
-   Static Bundled—Supported only with the B2B Commerce and Revenue Cloud licenses.

#### API Version

67.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CreateQuoteFromProductOutput createQuoteFromProduct(String webstoreId, String productId, ConnectApi.CreateQuoteFromProductInput createQuoteFromProductInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productId_

    - : Type: String

      ID of the product to convert to a quote.

- _createQuoteFromProductInput_

    - : Type: [`ConnectApi.CreateQuoteFromProductInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-create-quote-from-product.md)

      Representation for creating a quote from a product.

#### Return Value

Type: [`ConnectApi.CreateQuoteFromProductOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-create-quote-from-product-output.md)

