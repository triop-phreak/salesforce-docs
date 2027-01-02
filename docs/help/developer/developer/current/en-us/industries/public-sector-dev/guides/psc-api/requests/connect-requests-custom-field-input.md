---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e05fab2038911ffe84ea9e0c758a14964cc540c138bef418658fb9fac045a5a9
title: Custom Field Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-custom-field-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-custom-field-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12ffd26b91323267baaf5095959df10d4555a7e5cb29d30da91c6da60c896d47
products:
  - Public Sector
---

# Custom Field Input

Input representation for the custom field.

## Root XML Tag

`<CustomField>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`dataType`|String|The data type of the custom field.<br/>Possible values are:<br/><ul><li>`Boolean`</li><li>`DateOnly`</li><li>`DateTime`</li><li>`MultiEnum`</li><li>`Number`</li><li>`String`</li><li>`TimeOnly`</li></ul>|Optional|56.0|
|`fieldName`|String|The name of the custom field.|Optional|56.0|
|`fieldValue`|Object|The value of the custom field.|Optional|56.0|

