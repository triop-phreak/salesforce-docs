---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de732ae72743bd16ab3b0b2ba5e925ce9b9951a9a4ec67ac627fdd7c2cebf3e9
title: Configurator Deleted Node Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-configurator-deleted-node-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-configurator-deleted-node-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 167602445bb76397d06a5e926532ae924530c22e8e46ed2fada0e1caaf1850a5
products:
  - Industry Solutions
---

# Configurator Deleted Node Input

Input representation of the nodes to be deleted from a product configuration.

## JSON Example


```nolang

    "deletedNodes": [
        {
            "path": ["0Q0DE000000ISHJs81", "0QLDE000000IBXw4AO"]
        }
    ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`path`|String[]|Path to the node that’s being deleted.|Required|60.0|

