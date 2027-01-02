---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d0c2aa37be6f36b88d4563f2cd52365e61be9f37e89669e52dd06f94f52f961
title: ConnectApi.MultipleEnsureFundsAsyncInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-multiple-ensure-funds-async.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-multiple-ensure-funds-async.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b633aea4452b4d037fecf5edc840c42712f23cce6492c02047a8ad8042150b3e
products:
  - Salesforce Platform
---

# ConnectApi.MultipleEnsureFundsAsyncInputRepresentation

List of Invoices and the associated OrderSummaries.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`asyncInputs`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​InnerEnsureFunds​AsyncInput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-inner-ensure-funds-async.md)>|List of Invoices to ensure funds for and the associated OrderSummaries.|Required|56.0|

**See Also**  


-   [multipleEnsureFundsAsync(multipleEnsureFundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#multipleensurefundsasyncmultipleensurefundsinput)

