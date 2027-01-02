---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f47727ed8703fc4d715dff30879adc73789616a9aabb9bd83338185ea726aa37
title: Selected Search Result Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-selected-search-result-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-selected-search-result-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0ea3d0323e34cebcde0b932bdec29b0296268e75a4998dd9e52c0f6b7833eaf
products:
  - Health
---

# Selected Search Result Input

Input representation for the selected search result.

## Root XML tag

`<selectedSearchResult>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`objectName`|String|The name of the object to be verified.|Required|54.0|
|`selectedRecordId`|String|The object record ID on which the data is to be verified.|Required|54.0|
|`selectedRecordObject`|[Field Value Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-field-value-input.md)[]|The object record fields on which the data is to be verified.|Optional|54.0|

