---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f31e55e38fb7aa052f8d9ba5fb505453252cc19b1ab7c44afb82718b94953266
title: Referral Form Configuration Step Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-form-configuration-step-input-rep.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-form-configuration-step-input-rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74e143e1da7555097d3ba407bea60baa6e9ed4978a40525084b3f9176ff45b38
products:
  - Financial Services
---

# Referral Form Configuration Step Input

Input representation of a single step within a referral form configuration record, including its layout order, optional visibility criteria, and list of sections.

## JSON Example


```nolang
{
  "id": null,
  "label": "Applicant Information",
  "sequence": 1,
  "isVisibilityConditional": false,
  "isDeleted": false,
  "criteria": null,
  "sections": [
    {
      "label": "Applicant Details",
      "sequence": 1,
      "isVisibilityConditional": false,
      "isDeleted": false,
      "fields": [
        {
          "apiName": "FirstName",
          "objectApiName": "Referral",
          "label": "First Name",
          "dataType": "String",
          "sequence": 1,
          "isRequired": true
        }
      ]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`criteria`|[Step Section Visibility Condition Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-step-section-visibility-condition-input-rep.md)|Conditions that control the visibility of this step. The first step is always visible and can't have criteria; subsequent steps can depend on fields defined in earlier steps or sections.|Optional|67.0|
|`id`|String|ID of the step. Required when you update or delete an existing step.|Required to update an existing step|67.0|
|`isDeleted`|Boolean|Indicates whether to delete the step and its configuration details (`true`) or not (`false`).|Optional|67.0|
|`isVisibility​Conditional`|Boolean|Indicates whether the visibility of this step depends on the configured `criteria` (`true`) or is always visible (`false`).|Optional|67.0|
|`label`|String|UI label or display name of the step.|Optional|67.0|
|`sections`|[Referral Form Configuration Step Section Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-form-cnfg-step-section-input-rep.md)[]|List of sections within the step.|Optional|67.0|
|`sequence`|Integer|Sequence in which the step appears on the screen in runtime, starting from 1. Lower values appear first on the screen.|Optional|67.0|

