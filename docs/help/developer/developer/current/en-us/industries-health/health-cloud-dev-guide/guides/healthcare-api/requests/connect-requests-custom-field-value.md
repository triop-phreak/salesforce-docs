---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 631ffbfbefc19f70886210b8d760a67cb335dc22576b0161fa3bf945d0f71b29
title: Custom Field Value Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-custom-field-value.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-custom-field-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 572d6d94f333fc6bc992efe56c72cdbc2b228e98a9dddbf2552411c3ac857f1e
products:
  - Life Sciences
---

# Custom Field Value Input

Adds additional information to any fields not mapped by the medication statement API.

## Root XML tag

`<CustomFieldValue>`

## JSON example


```nolang
{ 
   "CustomFieldValue": [ {
      "fieldName": "Laterality__c",
      "dataType": "picklist",
      "fieldValue": "Bilateral",
   } ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`dataType`|String|Specifies the primitive data type of a field.<br/>Possible values are:<br/><ul><li>`Boolean`</li><li>`DateOnly`</li><li>`DateTime`</li><li>`Number`</li><li>`String`</li><li>`TimeOnly`</li></ul>|Required|53.0|
|`fieldName`|String|The name of the field.|Required|53.0|
|`fieldValue`|Object|The value of the field.|Required|53.0|

