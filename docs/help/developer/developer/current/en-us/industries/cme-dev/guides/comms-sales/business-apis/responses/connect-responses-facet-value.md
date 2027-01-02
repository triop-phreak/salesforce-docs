---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88815190813be6a2bab8be159435b6f2c19e6222a9eafdfe186e66c999a0688c
title: Facet Value
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-facet-value.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-facet-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5df19a8355885e84841c0d65df0c45b67ea394bc7aabdc354237ca54104965c
products:
  - Industry Solutions
---

# Facet Value

Output representation of the facet values found in the search result.

## JSON Example


```nolang

      "values": [
        {
          "displayName": "1080p Built-in Display",
          "nameOrId": "1080p Built-in Display"
        },
        {
          "displayName": "2k Built-in Display",
          "nameOrId": "2k Built-in Display"
        },
        {
          "displayName": "4k Built-in Display",
          "nameOrId": "4k Built-in Display"
        }
      ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`display​Name`|String|Display name of the facet value.|Small, 63.0|63.0|
|`nameOr​Id`|String|ID or the internal name of the facet value.|Small, 63.0|63.0|

