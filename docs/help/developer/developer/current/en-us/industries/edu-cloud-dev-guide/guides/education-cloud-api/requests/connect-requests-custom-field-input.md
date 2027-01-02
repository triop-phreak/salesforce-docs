---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e142f4987e465293af108f51b6f638507ab0531ae1b2641762ea86fb8387889
title: Custom Field Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-custom-field-input.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-custom-field-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9e02749f2a1902f654e4641d5bb612fa8ccc7e7c212693a0b8281df67360b04
products:
  - Education
---

# Custom Field Input

Input representation of custom fields for the course offering.

## JSON Example


```nolang
{
  "courseOfferingScheduleCustomAttribute": [
    {
      "fieldName": "customField1__c",
      "fieldValue": "custom field value"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fieldName`|String|Name of the custom field.|Required|64.0|
|`fieldValue`|String|Value of the custom field.|Required|64.0|

