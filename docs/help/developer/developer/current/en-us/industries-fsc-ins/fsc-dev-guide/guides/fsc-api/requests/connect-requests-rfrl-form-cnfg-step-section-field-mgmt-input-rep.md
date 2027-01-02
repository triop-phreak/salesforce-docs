---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ca60ec576bcfc06989e68f7403fb12aee0578b42ccf4c2a8a09c2b4c7bb164f
title: Referral Form Configuration Step Section Field Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-rfrl-form-cnfg-step-section-field-mgmt-input-rep.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-rfrl-form-cnfg-step-section-field-mgmt-input-rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4820ba9e637f4a45f401ac682c92bfdff1228f6262145444d6ac9e59905e098
products:
  - Financial Services
---

# Referral Form Configuration Step Section Field Management Input

Input representation of a single field that appears within a step section of a referral form configuration record, including its display metadata, default value, and runtime behavior.

## JSON Example


```nolang
{
  "id": null,
  "apiName": "FirstName",
  "objectApiName": "Referral",
  "label": "First Name",
  "helpText": "Enter the applicant's legal first name.",
  "placeholder": "First name",
  "dataType": "String",
  "displayAs": null,
  "defaultValue": null,
  "targetObjectApiName": null,
  "sequence": 1,
  "isRequired": true,
  "readOnly": false,
  "hidden": false,
  "isDeleted": false,
  "description": "Applicant's legal first name."
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`apiName`|String|API name of the field to render on the form.|Optional|67.0|
|`dataType`|String|Lightning Data Service field data type, such as `String`, `DateTime`, `Date`, `Currency`, `Number`, `Picklist`, or `Boolean`.|Optional|67.0|
|`defaultValue`|String|Default value that pre-populates the field on the form.|Optional|67.0|
|`description`|String|Descriptive text for the field that admins see in the form builder to understand the field's purpose. The maximum supported length is 255 characters.|Optional|67.0|
|`displayAs`|String|Display override for picklist, boolean, or text fields.|Optional|67.0|
|`helpText`|String|Administrator-configured help text shown below the field on the form.|Optional|67.0|
|`hidden`|Boolean|Indicates whether to hide the field from the runtime intake form and preview (`true`) or show it (`false`). Hidden fields are still submitted using their configured default value, which lets administrators satisfy required-field constraints without user input.|Optional|67.0|
|`id`|String|ID of the field record that's associated with a step section. Required when you update or delete an existing field.|Required to update or delete an existing field.|67.0|
|`isDeleted`|Boolean|Indicates whether to delete the field (`true`) or not (`false`).|Optional|67.0|
|`isRequired`|Boolean|Indicates whether users must specify a value for this field at runtime (`true`) or not (`false`).|Optional|67.0|
|`label`|String|Custom display label for the field. This label overrides the default field label from metadata. The maximum supported length is 80 characters.|Optional|67.0|
|`objectApiName`|String|API name of the object that the field belongs to.|Optional|67.0|
|`placeholder`|String|Placeholder text shown inside the field input.|Optional|67.0|
|`readOnly`|Boolean|Indicates whether the field is read-only at runtime so users can't change its pre-filled value (`true`) or not (`false`).|Optional|67.0|
|`sequence`|Integer|Sequence in which the field appears within its step section, starting from 1. Lower values appear first on the screen.|Optional|67.0|
|`targetObjectApiName`|String|API name of the object referenced by the lookup field.|Optional|67.0|

