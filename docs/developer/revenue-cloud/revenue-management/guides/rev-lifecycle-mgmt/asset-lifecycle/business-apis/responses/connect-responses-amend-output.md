---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29f9744098667336d928f997b9a31954bdd628c144e9d6bef97dbc04e02c2726
title: Amendment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/asset-lifecycle/business-apis/responses/connect-responses-amend-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-amend-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 542783cdf5fa0698d8f935d0601d26afb8c6076e356203173b41953c7ac1bd87
products:
  - Revenue Cloud
---

# Amendment

Output representation of the details of an amendment record.

## JSON Example


```nolang
{
  "amendmenRecordId": "0Q0xx0000004NsSCAU",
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
|`amendment​RecordId`|String|ID of the amendment record that’s created for a quote or an order.|Small, 62.0|62.0|
|`errors`|[ARC Base Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-assets-arc-error.md)[]|Error responses if the creation of an amendment record fails.|Small, 62.0|62.0|
|`request​Id`|String|Request ID that’s used to track an async request.|Small, 62.0|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|

