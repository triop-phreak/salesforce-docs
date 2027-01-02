---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 624d70c456f4af168565fa439f5a5d594ac49570352f8ce9e4f21d577aa7a80b
title: Related Records Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-related-records-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-related-records-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4ab80b090b7a57262ff75c83cd0c90de662581da38dcbc7654b762bc1a01865
products:
  - Revenue Cloud
---

# Related Records Input

Input representation of the request to retrieve related ProductRampSegment or ProductUsageGrant records for Product2 object.

**JSON Example**


```nolang
{
  "recordIds": [
    "01txx0000006i44AAA",
    "01txx0000006i5gAAA"
  ],
  "relatedObjectNodes": [
    {
      "relatedObjectAPIName": "ProductRampSegment",
      "pageSize": 20,
      "offSet": 0
    },
    {
      "relatedObjectAPIName": "ProductUsageGrant",
      "pageSize": 10,
      "offSet": 0,
      "filter": {
        "criteria": [
          {
            "property": "status",
            "operator": "eq",
            "value": "active"
          },
          {
            "property": "effectivestartdate",
            "operator": "lte",
            "value": "2024-06-25"
          },
          {
            "criteriaType": "CustomWhereCondition",
            "value": "(effectiveenddate = null OR effectiveenddate >= 2024-06-25)"
          }
        ]
      }
    }
  ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlation​Id`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Optional|62.0|
|`recordIds`|String[]|List of record IDs to return the relatedObjects records for. The maximum number of record IDs supported is 20.|Required|62.0|
|`related​ObjectNodes`|[Related Object Node Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-related-object-node-input.md)[]|List of nodes for the related objects. The maximum number of related object nodes supported is two.|Required|62.0|

