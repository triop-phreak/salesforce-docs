---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39dcc6d4fc49dd3522e8db779e04df5111f97c68c2d5421c54e550f337d0904f
title: Data Gap Percentage Calculation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/requests/netzero-connect-request-datagap-percent-calc.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-connect-request-datagap-percent-calc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 177e35d76b9c7a516890968d2daebbca7b0b621bb4625aa4ebad3f3d4f967e5b
products:
  - Net Zero
---

# Data Gap Percentage Calculation Input

Input representation of Data Gap Percentage Calculation endpoint.

## JSON Example


```nolang
{
  "type": "string",
  "usageType": "string"
}

```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`type`|String|Specifies the reason for data gap percentage computation such as FuelConsumption.|Required|64.0|
|`usageType`|String|Specifies the usage category or purpose for the data such as ESG (Environmental, Social, and Governance).|Required|64.0|

