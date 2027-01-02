---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd183a9769571bc1e23fccdb6bdb062278951b2d113e459359ccf8a323e4dfd6
title: CdpDataSpace Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-cdpdataspace-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-cdpdataspace-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4ff8f7390736858a9debcdde3346a0ef4a0eb3b2bce1ab585681ff53a6f9425
products:
  - Salesforce Platform
---

# CdpDataSpace Class

Get Data 360 data spaces.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CdpDataSpace Methods

These methods are for `CdpDataSpace`. All methods are static.

-   **[getAllDataSpaces(batchSize, offset, orderBy)](#getalldataspacesbatchsize-offset-orderby)**  


    Get a collection of all data spaces that a user is assigned to.

-   **[getDataSpace(idOrName)](#getdataspaceidorname)**  


    Get a data space by ID or API name.


### `getAllDataSpaces(batchSize, offset, orderBy)`

Get a collection of all data spaces that a user is assigned to.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DataSpaceCollectionRepresentation getAllDataSpaces(Integer batchSize, Integer offset, String orderBy)`



#### Parameters

- _batchSize_

    - : Type: Integer

      Number of results to return in each response. Values are from `1` through `4999`. For example, specify `50` to return 50 results.

- _offset_

    - : Type: Integer

      Number of rows to skip before returning results. Must be greater than or equal to `0`. For example, specify `0` to skip no rows.

- _orderBy_

    - : Type: String

      Sort order for the result set. Results are ordered by ID. Specify `id` to order results in ascending order. Specify `id desc` to order results in descending order.

#### Return Value

Type: [`ConnectApi.DataSpaceCollectionRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-data-space-collection.md)

### `getDataSpace(idOrName)`

Get a data space by ID or API name.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DataSpaceInfoRepresentation getDataSpace(String idOrName)`



#### Parameters

- _idOrName_

    - : Type: String

      ID or API name of the data space.

#### Return Value

Type: [`ConnectApi.DataSpaceInfoRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-data-space-info.md)

