---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec1109c719493d012f4ddcd20e657e744491706c2ea7dd514ab5102085c75fe2
title: Manage Product Relationship Rules Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-manage-product-relationship-rules-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-manage-product-relationship-rules-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2eba6d951d7a159358b18724dd2949994cf6d62a5b2c768a5d3b0ce41b3fc3c8
products:
  - Industry Solutions
---

# Manage Product Relationship Rules Response

Review top-level status, processed item count, and per-item outcomes for manage product relationship rule operations.

## JSON Example


```nolang
{
  "correlationId": "8f20aa71-5db2-4fdf-b068-b500b9fb7f66",
  "count": 1,
  "results": [{"index":0,"method":"CREATE","outcome":"OK","ruleId":"0prxx0000002AbcAAE","errors":[],"warnings":[]}],
  "status": {"code":"200","message":"Request completed successfully.","errors":[]}
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`correlationId`|String|Caller-supplied or server-generated correlation ID.|Optional|68.0|
|`count`|Integer|Number of result entries returned for processed items.|Optional|68.0|
|`results`|Object[]|Per-item outcomes aligned with input order.|Optional|68.0|
|`status`|Object|Top-level status summarizing overall request outcome.|Optional|68.0|

