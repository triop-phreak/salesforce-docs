---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 994ecb8ab00743acb4c7da6dfb5e8d612a018d033e54ae32ec1ec49c6b799e61
title: ConnectApi.CommerceAddressCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-commerce-address-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-address-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e5a6d6fac1c0b882535bdc8504d7b6eed1392ac9017edbb2f1bbfc5d5d1f297
products:
  - Salesforce Platform
---

# ConnectApi.CommerceAddressCollection

A collection of Commerce addresses.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`count`|Integer|Count of addresses.|54.0|
|`currentPageToken`|String|Token to the current page of addresses.|54.0|
|`currentPageUrl`|String|URL to the current page of addresses.|54.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.CommerceAddressOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-address-output.md)>|Address Details|54.0|
|`nextPageToken`|String|Token to the next page of addresses.|54.0|
|`nextPageUrl`|String|URL to the next page of addresses.|54.0|
|`pageSize`|Integer|Page size for addresses.|54.0|
|`previousPageToken`|String|Token to previous page of addresses.|54.0|
|`previousPageUrl`|String|URL to the previous page of addresses.|54.0|
|`sortOrder`|[`ConnectApi.CommerceAddressSort`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommerceaddresssort)|Sort order for Commerce addresses.<ul><li>`CreatedDateAsc`—Sort in ascending order of created date.</li><li>`CreatedDateDesc`—Sort in descending order of created date.</li><li>`NameAsc`—Sort in ascending order of name.</li><li>`NameDesc`—Sort in descending order of name.</li></ul>|54.0|

