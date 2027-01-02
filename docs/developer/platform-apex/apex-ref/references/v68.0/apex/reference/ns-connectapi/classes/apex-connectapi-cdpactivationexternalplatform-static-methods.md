---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72e4c7aa4196ca6ca78835646528993b9da1b227a54de39e9a961d532bd253d0
title: CdpActivationExternalPlatform Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-cdpactivationexternalplatform-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-cdpactivationexternalplatform-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3df0f0a4ec7429818ea92d8f5e9eb02ef175ca8e63b5eee3203d49c5cb649c5
products:
  - Salesforce Platform
---

# CdpActivationExternalPlatform Class

Get Data 360 activation external platforms.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CdpActivationExternalPlatform Methods

These methods are for `CdpActivationExternalPlatform`. All methods are static.

-   **[getActivationExternalPlatforms()](#getactivationexternalplatforms)**  


    Get a list of all activation external platforms.

-   **[getActivationExternalPlatformsPaginated(limit, offset, orderBy)](#getactivationexternalplatformspaginatedlimit-offset-orderby)**  


    Get a paginated list of activation external platforms. Repeat the call for additional external platform results.


### `getActivationExternalPlatforms()`

Get a list of all activation external platforms.

#### API Version

64.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ActivationExternalPlatformCollection getActivationExternalPlatforms()`



#### Return Value

Type: [ `ConnectApi.ActivationExternalPlatformCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-activation-external-platform-collection.md)

### `getActivationExternalPlatformsPaginated(limit, offset, orderBy)`

Get a paginated list of activation external platforms. Repeat the call for additional external platform results.

#### API Version

64.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ActivationExternalPlatformCollection getActivationExternalPlatformsPaginated(Integer limit, Integer offset, String orderBy)`



#### Parameters

- _limit_

    - : Type: Integer

      Maximum number of external platform to return. Valid values are from `1` to `20`.

- _offset_

    - : Type: Integer

      Number of external platforms to skip before returning the first result. The value must be greater than or equal to `0`.

- _orderBy_

    - : Type: String

      Order in which to sort the results based on the `createdDate` field. Specify the field name followed by `asc` for ascending order or `desc` for descending order. If you specify only the field name, results are sorted in ascending order. For example, `createdDate asc` and `createdDate` yield the same results.

#### Return Value

Type: [ `ConnectApi.ActivationExternalPlatformCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-activation-external-platform-collection.md)

