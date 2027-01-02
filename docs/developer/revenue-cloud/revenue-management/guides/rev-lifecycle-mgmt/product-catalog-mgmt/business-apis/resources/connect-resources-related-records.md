---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cc2f36800c80e5f7eba4ba617b7da1ae6949ae6d96d394d73a0f1534a25bde9
title: Product Related Records List (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-related-records.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-related-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c89ca7747fbf0dbf12bf24cdc1d2c7a2082771ba548daed2c68032d2b145cf7
products:
  - Revenue Cloud
---

# Product Related Records List (POST)

Retrieve related ProductRampSegment or ProductUsageGrant records for Product2 object.

**Resource**


```nolang
/connect/pcm/relatedRecords/{entityName}
```

The supported entity or object is Product2.

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/relatedRecords/{product2}
```

**Available Version:** 62.0

**HTTP Methods:** POST

**Note:** POST methods typically create an item, but for this resource POST is used to retrieve information.

**Request Body for POST**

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
|`related​ObjectNodes`|[Related Object Node Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-related-object-node-input.md)[]|List of nodes for the related objects. The maximum number of related object nodes supported is two.|Required|62.0|

**Response Body for POST:** [Related Records List](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-related-records-list-output.md)

