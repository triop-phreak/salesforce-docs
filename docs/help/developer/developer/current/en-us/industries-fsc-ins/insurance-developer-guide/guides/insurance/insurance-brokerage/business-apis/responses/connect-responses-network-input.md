---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9919e9df13cbe616adf5b827207787daa27e0170784ae62b9dfd114150a4a27
title: Plan Benefit Networks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-network-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-network-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c939d4b3009d3d9708fbaf275091c7ff6e0ad19f1465c770868be93bd0af9655
products:
  - Insurance
---

# Plan Benefit Networks

Output representation details of the insurance policy coverage networks.

## JSON Example


```nolang
{
  "networks": [
    {
      "id": "n1",
      "network": "FIRST_NETWORK_TIER",
      "name": "Preferred Network",
      "sequence": 1
    },
    {
      "id": "n2",
      "network": "SECOND_NETWORK_TIER",
      "name": "In Network",
      "sequence": 2
    }
  ]
}

```

## Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|String|ID of the insurance policy coverage network.|63.0|
|`name`|String|Name of the insurance policy coverage network.|63.0|
|`network`|String|Insurance policy coverage network tier type.|63.0|
|`sequence`|String|Sequence field of the insurance policy coverage network.|63.0|

