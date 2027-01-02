---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f08c0b0e2bb223ae491b8df920f18b0b79e08c2680d310e3e4e36ed734db9dd
title: Edu External ID Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-edu-external-id-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-edu-external-id-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69bdbe6a80c68a115069a876d7411bf7eaeed64224e35201fda789e145f98de9
products:
  - Education
---

# Edu External ID Details Input

Input representation of external fields associated with learning object.

## JSON Example


```nolang
{
    "fieldName": "external_course_id",
    "fieldValue": "12345"
  }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fieldName`|String|Field name of the external id.|Optional|62.0|
|`fieldValue`|String|Field value of the external id.|Optional|62.0|

