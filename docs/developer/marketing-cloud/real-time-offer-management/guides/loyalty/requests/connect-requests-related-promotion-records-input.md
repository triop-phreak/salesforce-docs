---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c560e026c94b00a811a80975c7a1aeb624eeb24137946d7df21b43492df5b298
title: Related Promotion Records Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/connect-requests-related-promotion-records-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-related-promotion-records-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99744da5cb2df57ce62a038c72c4df9a488f8f00306c09f6f1f096bb39d8a3e1
products:
  - Marketing
---

# Related Promotion Records Input

Input representation that decides which related records and fields of the existing promotion are cloned and associated with the new promotion.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`relatedObject​ApiName`|String|API name of the promotion's related object whose records associated with the existing promotion must be cloned for the new promotion.|Small, 61.0|61.0|
|`relatedObject​Promotion​FieldName`|String|The name of the Promotion field in the related object whose record has to be cloned and associated with the new promotion.|Small, 61.0|61.0|

