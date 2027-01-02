---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 105a19cd574d1670c16e61ded4a59c352772f8b41da1fb246f3cd48f6207e594
title: Referral Assignment Rule List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-assignment-rule-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-rule-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a597dc657141f2bba58ac5da4bf3257c8e6cff672346d0dd9f1f714ec42d10b3
products:
  - Financial Services
---

# Referral Assignment Rule List

The response representation containing all referral assignment rules sorted by sequence number.

## JSON Example


```nolang
{
  "isSuccess": true,
  "httpStatusCode": 200,
  "totalRulesCount": 2,
  "rules": [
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
  ]
}

```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 67.0|67.0|
|`httpStatusCode`|Integer|HTTP status code that indicates the result of the API operation.|Big, 67.0|67.0|
|`totalRulesCount`|Integer|Total number of assignment rules that the API returns.|Big, 67.0|67.0|
|`rules`|Referral Assignment Rule[]|List of referral assignment rules and their details. See [Referral Assignment Rule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-rule-output.md).|Big, 67.0|67.0|

