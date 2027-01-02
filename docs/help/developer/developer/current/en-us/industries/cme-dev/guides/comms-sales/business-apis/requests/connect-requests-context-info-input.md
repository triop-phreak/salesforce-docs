---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 078afa877925da9407318a2489482b964d4c74d7faba28e339e957b23e7aa2ea
title: Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-context-info-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-context-info-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc9e3018ca76dff4dbda20030eb6c9c4acd0cf2cdc737bd0f11a87a15c69fccf
products:
  - Industry Solutions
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
|`contextId`|String|ID of the context that represents the created session for the sales transaction. This property is supported only for a PATCH request.<br/>If the `contextId` property isn’t specified, the Place Sales Transaction API generates the context ID for the sales transaction.|Optional|63.0|

