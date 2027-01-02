---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45b1c6db87b5b10bea5c543acaa233d6324c03e360b6cf7181e866ea7541ea67
title: Credit Memo Addresses Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-credit-memo-addresses-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-memo-addresses-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 174645684c819e315f91f4d7180cc85ca653ac024c7f2d75e1717fb94927117e
products:
  - Revenue Cloud
---

# Credit Memo Addresses Input

Input representation of the details of the billing and shipping addresses.

## JSON Example


```nolang
{
  "billingAddress": {
    "street": "1 Market St #300",
    "city": "San Francisco",
    "state": "CA",
    "country": "US",
    "postalCode": "94105",
    "latitude": "37.789901",
    "longitude": "-122.396923"
  },
  "shippingAddress": {
    "street": "415 Mission St",
    "city": "San Francisco",
    "state": "CA",
    "country": "US",
    "postalCode": "94105",
    "latitude": "37.789901",
    "longitude": "-122.396923"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`billing​Address`|[Address Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-address-input.md)[]|Billing address for charge or adjustment line.|Optional|62.0|
|`shipping​Address`|[Address Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-address-input.md)[]|Shipping address for charge or adjustment line.|Optional|62.0|

