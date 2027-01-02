---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d498cecd33460846545607475a7780f1044030aa9adb7b352ef96b60b59fdfe2
title: Networks Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-update-plan-benefit-network.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-update-plan-benefit-network.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 750602acef261fe329bf9af7296685167e7767e317a1ef2c7c14c4d1e6f76176
products:
  - Insurance
---

# Networks Input

Represents Insurance Policy Coverage Networks for creating plan benefits.

## JSON Example


```nolang
{
  "networks": [
    {
      "network": "First Network Tier",
      "name": "Preferred Network Updated"
    },
    {
      "network": "Second Network Tier",
      "name": "In Network Updated"
    },
    {
      "network": "Third Network Tier",
      "name": "Out Network"
    }
  ]
}

```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|The name of the network.|Required|63.0|
|`network`|String|Tier type of the network.|Required|63.0|

