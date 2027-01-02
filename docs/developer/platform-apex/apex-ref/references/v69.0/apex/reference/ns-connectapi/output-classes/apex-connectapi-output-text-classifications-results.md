---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 028f8ce305a7c17984cc0e0481cef562fdb1f116ff8693468e1a0e23ee11a826
title: ConnectApi.TextClassificationsResultOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-text-classifications-results.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-text-classifications-results.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d0065ec935bf4960a8b4fb1a05f88e421776f634bb2b98ae4880fa42fa32e1f
products:
  - Salesforce Platform
---

# ConnectApi.TextClassificationsResultOutputRepresentation

Text classifications result.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`classifications`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[ConnectApi.ClassificationsOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-text-classifications.md)>|List of classifications that each text string was given after analysis.|**59.0**|
|`classificationsId`|String|Response ID to receive feedback for classification.|**59.0**|

