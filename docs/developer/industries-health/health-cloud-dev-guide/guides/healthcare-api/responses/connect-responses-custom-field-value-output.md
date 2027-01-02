---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5550bbc1b6459d456512196c797dc1d50f2193ed8add42045c4838285d390cb
title: Custom Field Value
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-custom-field-value-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-custom-field-value-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09c70650291229d0c2b1e12fa2381f9a9b19f83c7b457ad61515b8027282619f
products:
  - Life Sciences
---

# Custom Field Value

The output representation of the custom field values.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`dataType`|String|Specifies the primitive data type of a field.<br/>Possible values are:<br/><ul><li>`Boolean`</li><li>`DateOnly`</li><li>`DateTime`</li><li>`Number`</li><li>`String`</li><li>`TimeOnly`</li></ul>|Small, 53.0|53.0|
|`fieldName`|String|The name of the custom field.|Small, 53.0|53.0|
|`fieldValue`|Object|The value of the custom field.|Small, 53.0|53.0|
|`message`|String|A message with any errors that can encounter while processing the request.|Small, 53.0|53.0|

