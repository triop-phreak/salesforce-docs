---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2242b05bb11dbf01d866690bd0d6df171e3a00840e5987652df5c6dd60f7d18b
title: Addresses Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-addresses-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-addresses-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 007e73b2ae926947a962cc648ccf040a0844d83bc24f2b4a3283b512550ef235
products:
  - Revenue Cloud
---

# Addresses Input

Input representation of the details of the addresses for calculating tax.

## JSON Example


```nolang
{
  "addresses": {
    "billTo": {
      "street": "123 Main Street",
      "city": "Bainbridge Island",
      "state": "WA",
      "postalCode": "98110",
      "country": "US"
    },
    "soldTo": {
      "street": "123 Main Street",
      "city": "Bainbridge Island",
      "state": "WA",
      "postalCode": "98110",
      "country": "US"
    },
    "shipFrom": {
      "street": "123 Alaskan Way",
      "city": "Seattle",
      "state": "WA",
      "country": "US",
      "postalCode": "98101"
    },
    "shipTo": {
      "street": "123 Main street",
      "city": "Bainbridge Island",
      "state": "WA",
      "postalCode": "98110",
      "country": "US"
    }
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`billTo`|[Address Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-address-input.md)|Billing address of the item.|Optional|62.0|
|`shipFrom`|[Address Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-address-input.md)|Address that the item is shipped from.|Optional|62.0|
|`shipTo`|[Address Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-address-input.md)|Address that the item is shipped to.|Required|62.0|
|`soldTo`|[Address Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-address-input.md)|Address of the entity that the item is sold to.|Optional|62.0|

