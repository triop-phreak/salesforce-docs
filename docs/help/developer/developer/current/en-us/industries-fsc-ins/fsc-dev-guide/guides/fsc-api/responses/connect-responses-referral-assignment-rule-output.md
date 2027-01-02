---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9df66d12d43ee896a940aba043aebe2705789156feb686314428fa723a03750a
title: Referral Assignment Rule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-assignment-rule-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-rule-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae0764f355f2acc0c565b2b4946bf0ecdeb92cb6656527311e3e3fc05677ad2e
products:
  - Financial Services
---

# Referral Assignment Rule

The response representation for a single referral assignment rule.

## JSON Example


```nolang
{
  "isSuccess": true,
  "httpStatusCode": 200,
  "ruleApiName": "Assign_big_home_loans_to_UserB_1779624043348",
  "name": "Assign big home loans to User B",
  "description": "High-value home-loan referrals routed to the senior loan officer.",
  "status": "Active",
  "sortOrder": 10,
  "ruleLogicalExpression": "1 AND 2",
  "conditions": [
    {
      "fieldApiName": "Referral_Product__c",
      "operator": "Equals",
      "values": ["homeloan"],
      "sortOrder": 1
    },
    {
      "fieldApiName": "Referral_Value__c",
      "operator": "GreaterThan",
      "values": ["500000"],
      "sortOrder": 2
    }
  ],
  "assignee": {
    "type": "USER",
    "id": "005xx0000002BBBBB2"
  }
}

```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 67.0|67.0|
|`httpStatusCode`|Integer|HTTP status code that indicates the result of the API operation.|Big, 67.0|67.0|
|`ruleApiName`|String|API name of the rule.|Big, 67.0|67.0|
|`name`|String|Display name of the referral assignment rule.|Big, 67.0|67.0|
|`description`|String|Description of the referral assignment rule.|Big, 67.0|67.0|
|`status`|String|Current status of the referral assignment rule, such as Draft, Active, or Inactive.|Big, 67.0|67.0|
|`sortOrder`|Integer|Execution sort order of the rule.|Big, 67.0|67.0|
|`ruleLogicalExpression`|String|Logical expression that determines how conditions are evaluated when a rule has more than one condition. For example, `1 AND 2 AND 3`, `1 OR 2 OR 3`, or a custom expression such as `1 AND (2 OR 3)`.|Big, 67.0|67.0|
|`conditions`|Referral Assignment Rule Condition[]|Criteria that a referral must satisfy for this assignment rule to match. See [Referral Assignment Rule Condition](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-rule-condition-output.md).|Big, 67.0|67.0|
|`assignee`|Referral Assignment Rule Assignee|User or queue that receives referrals matching this rule. See [Referral Assignment Rule Assignee](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-rule-assignee-output.md).|Big, 67.0|67.0|

