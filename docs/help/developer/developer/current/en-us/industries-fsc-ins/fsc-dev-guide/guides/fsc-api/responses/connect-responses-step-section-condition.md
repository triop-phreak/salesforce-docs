---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e62d2668ee97f2c276336646c6681c465b8f079bf6d9b25919fb0794b0856965
title: Step Section Condition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-step-section-condition.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-step-section-condition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f588454775f8b39aacafd6acfb5a1b8cc6d9e5a97d929fbfe11113eedbd13e6d
products:
  - Financial Services
---

# Step Section Condition

Output representation of a single condition that governs the visibility of a step or section within a referral form configuration.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`apiName`|String|API name of the field used to evaluate this visibility condition.|Big, 67.0|67.0|
|`id`|String|ID of the individual conditional rule within the visibility criteria set.|Big, 67.0|67.0|
|`operator`|String|Operator applied between `apiName` and `value` to evaluate the condition. Valid values are: `Equals`, `Contains`.|Big, 67.0|67.0|
|`sequence`|Integer|Sequence in which the condition appears on the screen, starting from 1. Lower values appear first on the screen.|Big, 67.0|67.0|
|`value`|String|Value that is compared against the field identified by `apiName`.|Big, 67.0|67.0|

