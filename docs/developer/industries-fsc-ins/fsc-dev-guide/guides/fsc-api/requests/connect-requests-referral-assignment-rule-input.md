---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 404b7eb163fe577866350c495e54d93175c9c15d5c98a074d0887400b6ec67c2
title: Referral Assignment Rule Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-assignment-rule-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-assignment-rule-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e1028831e955cc1fb7e4eb13ac30aad624689f98c214a795f757293be9979db
products:
  - Financial Services
---

# Referral Assignment Rule Input

The request payload used to create a draft referral assignment rule.

## JSON Example


```nolang
{
  "name": "Assign big home loans to User B",
  "description": "High-value home-loan referrals routed to the senior loan officer.",
  "sortOrder": 10,
  "ruleLogicalExpression": "1 AND 2",
  "conditions": [
    {
      "fieldApiName": "Referral_Product__c",
      "operator": "Equals",
      "values": ["homeloan"]
    },
    {
      "fieldApiName": "Referral_Value__c",
      "operator": "GreaterThan",
      "values": ["500000"]
    }
  ],
  "assignee": {
    "type": "USER",
    "id": "005xx0000002BBBBB2"
  }
}

```

## Properties

|Property Name|Type|Description|Required Or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`name`|String|Display name for the referral assignment rule. The maximum supported length is up to 80 characters.|Required|67.0|
|`description`|String|Description of the business purpose of the rule. The maximum supported length is up to 255 characters.|Optional|67.0|
|`sortOrder`|Integer|Order in which this rule is evaluated. Lower values are evaluated first.|Optional|67.0|
|`ruleLogicalExpression`|String|Logical expression that determines how conditions are evaluated when a rule has more than one condition. For example, use `1 AND 2 AND 3` when the referral must match every condition, `1 OR 2 OR 3` when it must match at least one, or a custom expression such as `1 AND (2 OR 3)` for a specific combination.|Optional|67.0|
|`conditions`|Referral Assignment Condition Input[]|Criteria that a referral must satisfy for this assignment rule to match. See [Referral Assignment Condition Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-assignment-condition-input.md).|Required|67.0|
|`assignee`|Referral Assignment Assignee Input|User or queue that receives referrals matching this rule. See [Referral Assignment Assignee Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-assignment-assignee-input.md).|Required|67.0|

