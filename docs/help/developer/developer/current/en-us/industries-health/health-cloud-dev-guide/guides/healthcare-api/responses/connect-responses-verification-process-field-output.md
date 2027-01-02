---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb0049c4455c8cfb58e77d6086a2b24d8277f49f2c755889e93d76627063f016
title: Verification Process Field Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-verification-process-field-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-verification-process-field-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7cba60f0a7ce95839206a60f6c2edcf1d13ddeee37437093b147cc6aef8b4564
products:
  - Health
---

# Verification Process Field Output

Represents the Identity Verification Process Field record.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`dataSourceType`|String|The data source type. Possible values are:<ul><li>`External`<br/>Note: In API version 54.0, an external data source type isn’t supported.</li><li>`Salesforce`</li></ul>|Small, 54.0|54.0|
|`dataType`|String|The data type of the field.|Small, 54.0|54.0|
|`developerName`|String|The developer name of the record.|Small, 54.0|54.0|
|`fieldName`|String|The API name of the field that contains the data to be queried.|Small, 54.0|54.0|
|`fieldValueFormula`|String|Stores the formula that’s applied to the field value.|Small, 56.0|56.0|
|`fieldType`|String|Indicates how the field set in `fieldName` is to be used. Possible values are:<ul><li>Additional Result Field</li><li>Optional Verifier</li><li>Required Verifier</li><li>Result Field</li><li>Search Field</li><li>Search Filter</li></ul>|Small, 54.0|54.0|
|`label`|String|The record label.|Small, 54.0|54.0|

