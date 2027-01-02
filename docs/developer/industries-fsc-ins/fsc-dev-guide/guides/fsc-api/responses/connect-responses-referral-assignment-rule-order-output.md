---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5ead840c1d034f243c2b1c573603b43d672030a7dbc3d10437e36e0c8278a9c
title: Referral Assignment Rules Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-assignment-rule-order-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-rule-order-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4367eca5014bce934407a798de818ebac12f387989f6418b4568e0329f40b37b
products:
  - Financial Services
---

# Referral Assignment Rules Order

The response representation returned after updating the evaluation order of referral assignment rules.

## JSON Example


```nolang
{
  "success": true,
  "httpStatus": 200,
  "updatedRuleCount": 3
}

```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`success`|Boolean|Always `true` for successful responses.|Big, 67.0|67.0|
|`httpStatus`|Integer|Echo of the HTTP status code.|Big, 67.0|67.0|
|`updatedRuleCount`|Integer|Number of rules whose sort order was updated.|Big, 67.0|67.0|

