---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 131329804b23ca86e1e3bc6e3b99dbf8580bf3389999f9674ceef00e20690515
title: ConnectApi.ProcessPolicyLimitsInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-process-policy-limits.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-process-policy-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d0c868bcc1b89ade0000ea22bb629683eee44d753550a915fdeb16e9dc6ff6e
products:
  - Insurance
---

# ConnectApi.ProcessPolicyLimitsInputRepresentation

Input representation for processing policy limits for a claim loss item.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`adjustedAmount`|Double|Amount after adjustments are made based on the current standings of the policy limits.|Optional|65.0|
|`benefitName`|String|Name of the specific benefit or sub-coverage that the loss item applies to.|Optional|65.0|
|`limitUnitCount`|Integer|Unit count that the payment detail represents.<br/>Default value is 1.|Optional|65.0|
|`paymentDetailId`|Integer|ID of the claim coverage payment detail record that’s associated with the loss item.|Optional|67.0|

