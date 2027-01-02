---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca6f25490e3b2358cd185d457e9d8a7f19fb2aef443ed4db64bb507b39b32da0
title: Referral Form Configuration Step Section Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-form-cnfg-step-section-input-rep.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-form-cnfg-step-section-input-rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 566223daf659708ae44adc9550b899f20a773531a61f165f8d897ce87d25198d
products:
  - Financial Services
---

# Referral Form Configuration Step Section Input

Input representation of a section within a step of a referral form configuration record, including the section's fields, layout order, and optional visibility criteria.

## JSON Example


```nolang
{
  "id": null,
  "label": "Applicant Details",
  "description": "Basic details about the applicant.",
  "sequence": 1,
  "isVisibilityConditional": false,
  "isDeleted": false,
  "criteria": null,
  "fields": [
    {
      "id": null,
      "apiName": "FirstName",
      "objectApiName": "Referral",
      "label": "First Name",
      "dataType": "String",
      "sequence": 1,
      "isRequired": true,
      "readOnly": false,
      "hidden": false,
      "isDeleted": false
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`criteria`|[Step Section Visibility Condition Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-step-section-visibility-condition-input-rep.md)|Visibility criteria that determine whether this step section appears on the screen.|Optional|67.0|
|`description`|String|Description that explains the purpose or scope of the step section.|Optional|67.0|
|`fields`|[Referral Form Configuration Step Section Field Management Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-rfrl-form-cnfg-step-section-field-mgmt-input-rep.md)[]|List of fields that appear within this step section.|Optional|67.0|
|`id`|String|ID of the step section. Required when you update or delete an existing section.|Optional|67.0|
|`isDeleted`|Boolean|Indicates whether to delete the step section and its details (`true`) or not (`false`).|Optional|67.0|
|`isVisibility​Conditional`|Boolean|Indicates whether the visibility of this step section depends on the `criteria` conditions (`true`) or is always visible (`false`).|Optional|67.0|
|`label`|String|UI label or display name for the step section.|Optional|67.0|
|`sequence`|Integer|Sequence in which the step section appears within its step, starting from 1. Lower values appear first on the screen.|Optional|67.0|

