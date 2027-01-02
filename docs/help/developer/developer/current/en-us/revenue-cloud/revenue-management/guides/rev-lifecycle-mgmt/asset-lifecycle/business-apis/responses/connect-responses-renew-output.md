---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16dea928d1c23f29920af268089a50efa11c1aa53953b7b03d883875c597a592
title: Renewal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/asset-lifecycle/business-apis/responses/connect-responses-renew-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-renew-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c74972371ac046993928161e5ed52acfaa29bd02afcd79d3b78436fb03a2b140
products:
  - Revenue Cloud
---

# Renewal

Output representation of the details of a renewal record.

## JSON Example


```nolang
{
  "renewalRecordId": "0Q0xx0000004NsSCAU",
  "errors": [
    {
      "errorCode": "REQUIRED_FIELD_MISSING",
      "errorMessage": "Specify a value for quantityChange, and try again."
    }
  ],
  "requestId": "16Pxx0000004NIy",
  "success": true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[ARC Base Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-assets-arc-error.md)[]|Error responses if the creation of a renewal record fails.|Small, 62.0|62.0|
|`renewal​RecordId`|String|ID of the renewal record that’s created for the Quote or Order record.|Small, 62.0|62.0|
|`requestId`|String|Request ID that’s used to track the async request.|Small, 62.0|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|

