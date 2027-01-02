---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b783dbfe52aedbb1f59e971677a8a923a822fec03110e15e9157f5cb06c33af8
title: Configurator Updated Node Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-configurator-updated-node-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-configurator-updated-node-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58ff524b2a6f6d571a615c96cc522cc0265fc5b682f1db1209de91c285567f39
products:
  - Industry Solutions
---

# Configurator Updated Node Input

Input representation of the nodes to be updated in a product configuration.

## JSON Example


```nolang

    "updatedNodes": [
        {
            "path": ["0Q0DE000000ISHJs81", "0QLDE000000IBXw4AO"],
            "updatedAttributes": {
                "Quantity": 5
            }
        }
    ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`path`|String[]|Path to the node that’s being updated.|Required|60.0|
|`updated​Attributes`|Map\<String, Object>|Details of the object that’s being updated. This property supports fields of objects from the Sales Transaction context definition, including custom objects and fields in your extended context definition.|Required|60.0|

