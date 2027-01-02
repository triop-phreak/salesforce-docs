---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02f484ed8a5f3dea9f202b11353db525e16770b239868450a79d64e94f2f3768
title: Record Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-record-details-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-record-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bee57f279973c6bbb0352460d05a495c2b7eb9add79551338ece85951f4b36f
products:
  - Revenue Cloud
---

# Record Details

Output representation of the record details including ID and name.

## JSON Example

This example shows the record details with ID and name.


```nolang
{
  "records": [
    {
      "id": "a0bxx0000004CqZAAU",
      "name": "PUR-001"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|Unique identifier of the object.|Big, 66.0|66.0|
|`name`|String|Display name of the object.|Big, 66.0|66.0|

