---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e39f131b25d4494bc2ecb902d5b4d9fd12d89654600f19396f3ba47b575007e2
title: Custom Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-custom-field.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-custom-field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 111ba1bbb9f7df205618a4faa6e9b9ee5bb8d5e2616f41f3e10b407de34e11a4
products:
  - Education
---

# Custom Field

Output representation of a custom field.

## JSON Example


```nolang
{
  "customAttributes": [
    {
      "fieldName": "Department",
      "fieldValue": "Engineering"
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`fieldName`|String|Name of the field.|Big, 65.0|65.0|
|`fieldValue`|String|Value of the field.|Big, 65.0|65.0|

