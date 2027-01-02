---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 525468aced090ef3bfe922744f7d60edfa0b61afbeb927fab1e7a9da0ef9f260
title: Loyalty Program Process Rule Step
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-loyalty-program-process-rule-step.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-program-process-rule-step.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5281703eca095ac7c314180c278b1ec3bdd0f2463ec1bb4dfe23b24ea4a59c8a
products:
  - Loyalty Management
---

# Loyalty Program Process Rule Step

Output representation of the loyalty program process rule step.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorMessage`|String|The message stating the reason for error, if any.|Small, 55.0|55.0|
|`sequenceNumber`|Integer|The sequence number of a rule step.|Small, 55.0|55.0|
|`status`|String|The status of the loyalty program process rule step execution. Possible values are `CriteriaNotMet`, `Failed`, or `Success`.|Small, 55.0|55.0|
|`stepName`|String|The name of the step in the loyalty program process rule.|Small, 55.0|55.0|
|`stepType`|String|Specifies the type of step in the loyalty program process rule. Possible values are `Action`, `Condition`, `ConditionGroup`, or `DefaultPath`.|Small, 55.0|55.0|

