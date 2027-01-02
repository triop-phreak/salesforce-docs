---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78ce60f7669ea4c42cb6db76a5a4061aed0ff5dacc656698e13cd4c2b4e7ad38
title: Error Warning Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-error-warning-details-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-error-warning-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c72d2d33910f84523641c60c2fddf046558f5ac30bfceaec4445e5bb2e20eec2
products:
  - Revenue Cloud
---

# Error Warning Details

Output representation of the individual warning or error message with associated record details.

## JSON Example

This example shows error details with record information.


```nolang
{
  "errorDetails": [
    {
      "relatedObjectAPIName": "ProductUsageRule",
      "records": [
        {
          "id": "a0bxx0000004CqZAAU",
          "name": "PUR-001"
        }
      ]
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`relatedObjectAPIName`|String|API name of the related object.|Big, 66.0|66.0|
|`records`|[Record Details](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-record-details-output.md)[]|Details of records that triggered the specific warning or error.|Big, 66.0|66.0|

