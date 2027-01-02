---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4af7ea6d9a2b0ff83cefcd2cab1afb9f7ad45961c1ef673c3f7895a44072cfd0
title: Referral Form Configuration Success Message Rule Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-rfrl-form-cnfg-success-message-rule-mgmt-input-rep.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-rfrl-form-cnfg-success-message-rule-mgmt-input-rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8467fd2331fa4c2390ea4cb1720bf4e7c905d6f7a39e2dd42e352dbf131d9210
products:
  - Financial Services
---

# Referral Form Configuration Success Message Rule Management Input

Input representation of a single success-screen message rule, including the criteria that must match at runtime and the message shown when it does.

## JSON Example


```nolang
{
  "id": null,
  "ruleLabel": "Mortgage referrals",
  "criteria": {
    "logicalExpression": "0",
    "triggerConditions": [
      {
        "apiName": "Referral_Product__c",
        "operator": "Equals",
        "value": "Mortgage",
        "sequence": 1
      }
    ]
  },
  "message": {
    "body": "Your mortgage referral was received.",
    "format": "plainText"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`criteria`|[Step Section Visibility Condition Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-step-section-visibility-condition-input-rep.md)|Conditions that must match at runtime for this rule's message to appear.|Optional|67.0|
|`id`|String|ID of the success-screen message rule. Pass `null` when you create a new rule.|Optional|67.0|
|`message`|[Referral Form Configuration Success Rule Message Management Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-rfrl-form-cnfg-success-rule-message-mgmt-input-rep.md)|Message body to show when this rule's criteria matches.|Optional|67.0|
|`ruleLabel`|String|Administrator-configured label that identifies the message rule.|Optional|67.0|

