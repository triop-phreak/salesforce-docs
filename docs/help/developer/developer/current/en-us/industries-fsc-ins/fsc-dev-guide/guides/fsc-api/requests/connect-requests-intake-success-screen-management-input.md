---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b36da7c9302fc1a08f8dbd74677ca62ceb2bb16d8b8892b4fde5543c8f9a765e
title: Intake Success Screen Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-intake-success-screen-management-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-intake-success-screen-management-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df377f11711f26f08a41e261591290b37ade30492482e4ec68f4f377c379d703
products:
  - Financial Services
---

# Intake Success Screen Management Input

Input representation of the success-screen configuration for a referral intake form, including the default message and any conditional message rules.

## JSON Example


```nolang
{
  "defaultMessage": {
    "heading": "Thanks for your referral",
    "subtitle": "A specialist will contact you within one business day.",
    "subtitleFormat": "plainText"
  },
  "messageRules": [
    {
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
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`defaultMessage`|[Referral Form Configuration Success Message Management Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-rfrl-form-cnfg-success-message-mgmt-input-rep.md)|Default message that's shown on the success screen when no message rule matches.|Optional|67.0|
|`messageRules`|[Referral Form Configuration Success Message Rule Management Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-rfrl-form-cnfg-success-message-rule-mgmt-input-rep.md)[]|Ordered list of message rules that are evaluated when the form is submitted. The list order is the evaluation order, and the first rule whose criteria matches is shown.|Optional|67.0|

