---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80fccadfa1ce8ff0d2ef10fbd33dcfdfb6b4734ee65bd8652869a19ab9f7944f
title: Referral Assignment Rule Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-assignment-rule-update-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-assignment-rule-update-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab6d12745cc10f9bf958f9d658b24d1ccd7f69562e85bf4861b4f566a27114e0
products:
  - Financial Services
---

# Referral Assignment Rule Update Input

The request payload used to replace the definition of a draft or inactive referral assignment rule.

## JSON Example


```nolang
{
  "name": "Assign big home loans to User B (rev 2)",
  "description": "Now routed to Loan Officer Team B (updated 2026-05-12).",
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
      "values": ["750000"]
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
|`ruleLogicalExpression`|String|Logical expression that determines how conditions are evaluated when a rule has more than one condition. For example, use `1 AND 2 AND 3` when the referral must match every condition, `1 OR 2 OR 3` when it must match at least one, or a custom expression such as `1 AND (2 OR 3)` for a specific combination.|Optional|67.0|
|`conditions`|Referral Assignment Condition Input[]|Criteria that a referral must satisfy for this assignment rule to match. See [Referral Assignment Condition Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-assignment-condition-input.md).|Required|67.0|
|`assignee`|Referral Assignment Assignee Input|User or queue that receives referrals matching this rule. See [Referral Assignment Assignee Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-assignment-assignee-input.md).|Required|67.0|

