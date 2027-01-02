---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a34b71c91ead8845595ec7c8754043c41d2935b9f444480dc9def18eaf580b4
title: Attribute Picklist Value
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-attribute-picklist-value-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-attribute-picklist-value-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 073b39b6917b453031c89b213bd6f5c8fb3b17a9cc440059d220b261b21b9a76
products:
  - Revenue Cloud
---

# Attribute Picklist Value

Output representation of the attribute picklist value.

## JSON Example


```nolang
"values": [
      {
        "abbreviation": "IFM1"
        "code": "PV0051",
        "displayValue": "25G Intelligent Fabric Module with 8x 25G SFP28 ports",
        "id": "0v61Q0000008OMYQA2",
        "name": "25G Intelligent Fabric Module with 8x 25G SFP28 ports",
        "sequence": "1",
        "value": "25G Intelligent Fabric Module with 8x 25G SFP28 ports",
        "status" : "Active"
      }
     ]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`abbreviation`|String|Name of the picklist value that appears at run time.|Small, 60.0|60.0|
|`code`|String|Unique code of the picklist value within the picklist.|Small, 60.0|60.0|
|`display​Value`|String|Picklist value that appears at run time in the order capture page. If data translation is set up and specified in the org, the translated description is available.|Small, 60.0|60.0|
|`id`|String|ID associated with the attribute picklist value.|Small, 60.0|60.0|
|`name`|String|Name of the picklist value.|Small, 60.0|60.0|
|`sequence`|String|Order in which the picklist value appears in the picklist.|Small, 60.0|60.0|
|`status`|String|Status of the attribute picklist value.|Small, 62.0|62.0|
|`value`|String|Value of the picklist item. Value must be unique within the picklist.|Small, 60.0|60.0|

