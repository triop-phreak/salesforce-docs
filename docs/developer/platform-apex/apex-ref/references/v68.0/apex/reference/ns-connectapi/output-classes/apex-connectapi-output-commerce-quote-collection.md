---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3c7af3a6c761106845c2652d4741a1f5f4e989d4eddceb7f76f5ff16d0d5b90
title: ConnectApi.CommerceQuoteCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-commerce-quote-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-quote-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19eacf371d18acf51fb74812bbb766f1e928981c125a6994beb96d4a692caa6a
products:
  - Salesforce Platform
---

# ConnectApi.CommerceQuoteCollection

Representation of quotes associated to an account.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`count`|Integer|Number of quotes in the current page.|66.0|
|`currentPageToken`|String|Token identifying the current page.|66.0|
|`currentPageUrl`|String|URL identifying the current page.|66.0|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|Detailed error message if the retreive quotes operation was unsuccessful.|66.0|
|`nextPageToken`|String|Token identifying the next page.|66.0|
|`nextPageUrl`|String|URL identifying the next page.|66.0|
|`previousPageToken`|String|Token identifying the previous page.|66.0|
|`previousPageUrl`|String|URL identifying the previous page.|66.0|
|`quotes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.CommerceQuoteDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-quote-with-product-detail.md)>|Collection of quotes associated with an user account.|66.0|

**See Also**  


-   [getQuotes(webstoreId, effectiveAccountId, fields, sortParam, pageSize, pageToken, earliestDate, latestDate)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercequotes-static-methods.md#getquoteswebstoreid-effectiveaccountid-fields-sortparam-pagesize-pagetoken-earliestdate-latestdate)

