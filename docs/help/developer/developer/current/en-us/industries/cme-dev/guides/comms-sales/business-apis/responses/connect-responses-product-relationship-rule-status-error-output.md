---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb9c26e48f9f5f0af2617b5faad84ab5d9b434158bc1f6647ebe58c2073d1448
title: Product Relationship Rule Status Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-product-relationship-rule-status-error-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-product-relationship-rule-status-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed7a14fe03b578fda491378caa166e98581c91f6072f3d64517de4aa83707082
products:
  - Industry Solutions
---

# Product Relationship Rule Status Error

Review individual error entries included in the product relationship rule status block.

## JSON Example


```nolang
{
  "code": "INVALID_INPUT",
  "message": "Provide exactly one scope filter for searching rules."
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`code`|String|Error code, such as `INVALID_INPUT` or `INSUFFICIENT_ACCESS`.|Optional|68.0|
|`message`|String|Detailed message describing the specific failure.|Optional|68.0|

