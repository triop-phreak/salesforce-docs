---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 867ac611af8686c72c672db25d939e156100d06f0b3d144125eee89f230dc66d
title: Address Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-address-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-address-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8439d29f3a9d4a137bc9e4fb039b76a07176f370eb072439f3865694434cfec3
products:
  - Revenue Cloud
---

# Address Input

Input representation of the details of an address.

## JSON Example

**JSON Example**


```nolang
  "billingAddress": {
    "street": "1 Market St #300",
    "city": "San Francisco",
    "state": "CA",
    "country": "US",
    "postalCode": "94105",
    "latitude": "37.789901",
    "longitude": "-122.396923"
  }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`city`|String|Address city.|Optional|62.0|
|`country`|String|Address country.|Optional|62.0|
|`latitude`|Double|Latitude for the address.|Optional|62.0|
|`locationCode`|String|Location code for the address.|Optional|62.0|
|`longitude`|Double|Longitude for the address.|Optional|62.0|
|`postalCode`|String|Postal code for the address.|Optional|62.0|
|`state`|String|Address state.|Optional|62.0|
|`street`|String|Address street.|Optional|62.0|

