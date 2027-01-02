---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88cd4ad5519c0f7debc0dbc63bb8290eb9e57be430eb1a9a3919e86d960e3485
title: Verification Process Field Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-responses-verification-process-field-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-verification-process-field-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff92f6509b603550f8ce594eac272750a0adb5d9828cc7de34acdc54ddba6793
products:
  - Health
---

# Verification Process Field Input

Input representation of fields for the verification process.

## Root XML tag

`<verificationProcessField>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`dataSourceType`|String|The source type of the data.<br/>Possible values are:<br/><ul><li>`Salesforce`</li></ul>|Required|54.0|
|`developerName`|String|The developer name of the field.|Required|54.0|
|`fieldName`|String|The name of the field that contains the verification data based on the selected field type.|Required|54.0|
|`fieldValueFormula`|String|Stores the formula that's applied to the field value.|Optional|56.0|
|`fieldType`|String|Indicates the type of field.|Required|54.0|
|`label`|String|The label of the field.<br/>Note: If you don’t specify a label, the field label from the object is used.|Optional|54.0|

