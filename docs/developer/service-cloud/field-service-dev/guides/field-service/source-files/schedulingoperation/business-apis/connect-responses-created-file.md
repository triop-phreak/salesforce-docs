---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 553b91a389d59d3ea7a01aace5b7103abcd83a436e4d900463da54ca0c8acd02
title: Created File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/schedulingoperation/business-apis/connect-responses-created-file.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/connect-responses-created-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6f04024d23ef8edcf2d1bb011ef1de38f7950af5ecf40cf047a0a4733b2aeee
products:
  - Field Service
---

# Created File

Represents a single file created during a fetch optimization files operation.

## JSON Example

```nolang
{
  "contentVersionId": "string",
  "success": true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contentVersionId`|String|ID of the Content Version record created in the org for this file.|Small, 66.0|66.0|
|`success`|Boolean|Indicates whether the Content Version record was created successfully (`true`) or not (`false`).|Small, 66.0|66.0|

