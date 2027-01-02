---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9bf530581fdc0343ebb7698daa5bd9e43dbd38362b3a8bfc9abf74e2a008dcd
title: CommerceSearchSettings Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-commercesearchsettings-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-commercesearchsettings-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d88e0bbeae284f823223dd022b2b48bff8d528a7ad405d19d5767bb1af7950e1
products:
  - Salesforce Platform
---

# CommerceSearchSettings Class

Get indexes. Get index logs. Create an index of a product catalog.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CommerceSearchSettings Methods

These methods are for `CommerceSearchSettings`. All methods are static.

-   **[createCommerceSearchIndex(webstoreId, indexBuildType)](#createcommercesearchindexwebstoreid-indexbuildtype)**  


    Create an index of a product catalog.

-   **[getCommerceSearchIndex(webstoreId, indexId)](#getcommercesearchindexwebstoreid-indexid)**  


    Get a Commerce search index.

-   **[getCommerceSearchIndexes(webstoreId)](#getcommercesearchindexeswebstoreid)**  


    Get Commerce search indexes.

-   **[getCommerceSearchIndexLogs(webstoreId)](#getcommercesearchindexlogswebstoreid)**  


    Get Commerce search index logs.


### `createCommerceSearchIndex(webstoreId, indexBuildType)`

Create an index of a product catalog.

#### API Version

57.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommerceSearchIndex createCommerceSearchIndex(String webstoreId, String indexBuildType)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

**_indexBuildType_**

Type: [`ConnectApi.CommerceSearchIndexBuildType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchindexbuildtype)

Build type of the index. Values are:

-   `Full`
-   `Incremental`

#### Return Value

Type: [`ConnectApi.CommerceSearchIndex`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-search-index-output.md)

#### Usage

This method creates a live index that replaces the current live index. Any indexes that are in progress are removed when you manually create an index with this method.

### `getCommerceSearchIndex(webstoreId, indexId)`

Get a Commerce search index.

#### API Version

52.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommerceSearchIndex getSingleCommerceSearchIndex(String webstoreId, String indexId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _indexId_

    - : Type: String

      ID of the index.

#### Return Value

Type: [`ConnectApi.CommerceSearchIndex`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-search-index-output.md)

### `getCommerceSearchIndexes(webstoreId)`

Get Commerce search indexes.

#### API Version

52.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommerceSearchIndexCollection getCommerceSearchIndexes(String webstoreId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

#### Return Value

Type: [`ConnectApi.CommerceSearchIndexCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-search-index-collection-output.md)

### `getCommerceSearchIndexLogs(webstoreId)`

Get Commerce search index logs.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommerceSearchIndexLogCollection getCommerceSearchIndexLogs(String webstoreId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

#### Return Value

Type: [`ConnectApi.CommerceSearchIndexLogCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-search-index-log-collection.md)

