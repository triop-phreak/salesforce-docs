---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d048c9891f9fc6cf72f9426776bb077d0849906fe029fc709ff27ad4847d824
title: Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-context-info-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-context-info-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af4110b5c657275e5a3be5effa133fef78bd660f4a1a425c8e11c4d624e3cd81
products:
  - Revenue Cloud
---

# Context Input

Input representation of the context that's associated with a sales transaction for a quote or an order.

## JSON Example


```nolang
{
  "contextDetails": {
    "contextId": "e055bb18-d4e8-41c3-881e-0132b9561708"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextId`|String|ID of the context that represents the created session for the sales transaction. This property is supported only for a PATCH request. If the `contextId` property isn’t specified, the Place Sales Transaction API generates the context ID for the sales transaction.|Optional|63.0|

