---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4735d3e26b9f2737eb276db54a238d86d964a2e7e3ecd344136a93d1feb60c9
title: Referral Assignment Rule Create
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-assignment-rule-create-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-rule-create-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a60684693e2c378133dd3cccbfb17774a13f3881447cf720e8f0e63c555c2e08
products:
  - Financial Services
---

# Referral Assignment Rule Create

The response representation returned after creating a draft referral assignment rule.

## JSON Example


```nolang
{
  "isSuccess": true,
  "httpStatusCode": 201,
  "id": "9Qaxx0000004D8K",
  "ruleApiName": "Assign_big_home_loans_to_UserB_1779624043348",
  "name": "Assign big home loans to User B",
  "ruleStatus": "Draft"
}

```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 67.0|67.0|
|`httpStatusCode`|Integer|HTTP status code that indicates the result of the API operation. For a successful create request, the value is 201.|Big, 67.0|67.0|
|`id`|String|ID of the assignment rule record that’s created.|Big, 67.0|67.0|
|`ruleApiName`|String|System-generated API name of the referral assignment rule record.|Big, 67.0|67.0|
|`name`|String|Display name of the referral assignment rule.|Big, 67.0|67.0|
|`ruleStatus`|String|Status of the rule that’s created. This value is always `Draft` for newly created assignment rules.|Big, 67.0|67.0|

