---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6235ce6514670d9c44f87ec7cf37fe34b5eb44bee25c4c3a9f02d21ecdb5e5f8
title: Attribute Picklist
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-attribute-picklist-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-attribute-picklist-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 025719b9d24c8fe11b9a0fd0ad550d856f925d7f189d25aff6c980b478c61cca
products:
  - Revenue Cloud
---

# Attribute Picklist

Output representation of the attribute picklist.

## JSON Example


```nolang
"picklist": {
     "dataType": "Text",
     "description": "Fabric Module options",
     "id": "0v51Q000000TNDkQAO",
     "name": "Fabric Module options",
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
      },
      {
        "abbreviation": "IFM2"
        "code": "PV0052",
        "displayValue": "100G Intelligent Fabric Module with 8x 100G QSFP28 ports",
        "id": "0v61Q0000008OMZQA2",
        "name": "100G Intelligent Fabric Module with 8x 100G QSFP28 ports",
        "sequence": "2",
        "value": "100G Intelligent Fabric Module with 8x 100G QSFP28 ports",
        "status" : "Active"
      }
     ]
  }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`dataType`|String|Data type of the values in the picklist. Valid values are `Boolean`, `Date`, `Datetime`, `Number`, `Text`, `Currency`, or `Percent`.|Small, 60.0|60.0|
|`description`|String|Description of the picklist, such as the picklist purpose or the associated product.|Small, 60.0|60.0|
|`id`|String|ID associated with the attribute picklist record.|Small, 60.0|60.0|
|`name`|String|Name of the picklist value.|Small, 60.0|60.0|
|`values`|[Attribute Picklist Value](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-attribute-picklist-value-output.md)[]|List of values associated with the picklist.|Small, 60.0|60.0|

