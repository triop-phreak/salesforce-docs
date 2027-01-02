---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ee7d0a9c7bf038cbdcffc4be65611698a29f2536a47e5c63fce049c0123d29f
title: API Error Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-education-api-error-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-education-api-error-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4e449a98cef0c382df5459e458812385f1659a9d56f7991915d82054103d81c
products:
  - Education
---

# API Error Details

Output representation of the error details.

## Sample Output


```nolang
{
  "field": "name",
  "message": "success"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`field`|String|Field name that has an error.|Small, 62.0|62.0|
|`message`|String|Detailed message describing the error.|Small, 62.0|62.0|

