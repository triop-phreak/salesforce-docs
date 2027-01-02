---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bf4a3956fa83cb61ffce990e9ff1ce5435645c3e49e1a594f834502a7596163
title: Linear Relationship Candidates Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-linear-relationship-candidates-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-linear-relationship-candidates-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c93c490c42aecf2712a27939cddecd92430bbc27e57af3d423d5fccc150a106
products:
  - Industry Solutions
---

# Linear Relationship Candidates Response

Inspect candidate related items, applicable rules, and request status for a source line item.

## JSON Example


```nolang
{
  "lineItemId": "801xx0000012AbcAAE",
  "offset": 0,
  "pageSize": 25,
  "productName": "5G Plan",
  "relatedItems": [],
  "rules": [],
  "status": {"code":"200","errors":[],"message":"OK"},
  "totalCount": 0
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`lineItemId`|String|Source line item ID used for candidate retrieval.|Optional|68.0|
|`offset`|Integer|Response offset value applied to this page.|Optional|68.0|
|`pageSize`|Integer|Page size used for this response.|Optional|68.0|
|`productName`|String|Name of the source product associated with the line item.|Optional|68.0|
|`relatedItems`|Object[]|Candidate related line items eligible to link with the source product.|Optional|68.0|
|`rules`|Object[]|Applicable Relies On rule records and cardinality state for the source line item.|Optional|68.0|
|`status`|Object|Status details with request code, message, and error list.|Optional|68.0|
|`totalCount`|Integer|Total number of available candidate items before pagination.|Optional|68.0|

