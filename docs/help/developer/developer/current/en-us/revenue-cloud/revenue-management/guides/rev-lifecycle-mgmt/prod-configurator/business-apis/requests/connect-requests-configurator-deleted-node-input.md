---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e4c57dc1147cc5952b75671b045f977ccd698e93a40377153b5e1f8f0ce6d05
title: Configurator Deleted Node Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/requests/connect-requests-configurator-deleted-node-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-deleted-node-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 167602445bb76397d06a5e926532ae924530c22e8e46ed2fada0e1caaf1850a5
products:
  - Revenue Cloud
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

