---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62b61b16b32906c291346792fff3ba180ae1eb0dc016ef4c47fa6c9164ccd15d
title: Process Policy Limits Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-process-policy-limits-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-process-policy-limits-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 527ac9e05a4fb072142e89313b209ade7c908aa33c625bcd22897ead0ebde3ab
products:
  - Insurance
---

# Process Policy Limits Input

Input representation for processing policy limits for a claim loss item.

## JSON Example


```nolang
{
  "adjustedAmount": 1250.00,
  "benefitName": "Collision Coverage",
  "limitUnitCount": 1
  "paymentDetailId": "0l2xx0000000001CAA"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`adjusted​Amount`|Double|Amount after adjustments are made based on the current standings of the policy limits.|Optional|65.0|
|`benefitName`|String|Name of the specific benefit or sub-coverage that the loss item applies to.|Optional|65.0|
|`limitUnit​Count`|Integer|Unit count that the payment detail represents.<br/>Default value is 1.|Optional|65.0|
|`paymentDetailId`|Integer|ID of the claim coverage payment detail record that’s associated with the loss item.|Optional|67.0|

