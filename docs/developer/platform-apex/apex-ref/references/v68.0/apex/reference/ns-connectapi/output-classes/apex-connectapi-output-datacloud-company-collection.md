---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e572f65132e7ef00708ba1548329755757e47be89635aabe13c50ea717b23bc
title: ConnectApi.DatacloudCompanies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-datacloud-company-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-datacloud-company-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bac238565a501d0085428eec51da56f7447b6e0f0c2f40604d09ef6364cc08a
products:
  - Salesforce Platform
---

# ConnectApi.DatacloudCompanies

Lists all companies that were purchased in a specific order, page URLs, and the number of companies in the order.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`companies`|[ConnectApi.DatacloudCompany](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-datacloud-company.md#connectapidatacloudcompany)|A detailed list of companies that were part of a single order.|32.0|
|`currentPageUrl`|String|The URL for the current page of a list of companies.|32.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|32.0|
|`previousPageUrl`|String|The URL to the previous page of companies that were viewed before the current page. If this value is `null`, there’s no previous page.|32.0|
|`total`|Integer|The number of companies in the order. You can calculate the number of pages to display by dividing this number by your page size. The default page size is 25.|32.0|

