---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1421f86ae2449f4b42654b831a8dbd5f2e032e3f7ca47e468a82c6cd05b549e3
title: Addresses
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-addresses-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-addresses-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df9b79e6e92afebbb250d00bc4f89c9a0a27389ec21264b5794e1782d368f8a6
products:
  - Revenue Cloud
---

# Addresses

Output representation of the details of the addresses that are used for calculating tax.

## JSON Example


```nolang
{
  "addresses": {
    "shipFrom": {
      "locationCode": "67890"
    },
    "shipTo": {
      "locationCode": "12345"
    },
    "soldTo": {
      "locationCode": "12345"
    }
  }
}

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`shipFrom`|[Address](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-address-output.md)|Address that the item is shipped from.|Big, 62.0|62.0|
|`shipTo`|[Address](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-address-output.md)|Address that the item is shipped to.|Big, 62.0|62.0|
|`soldTo`|[Address](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-address-output.md)|Address that the item is sold to.|Big, 62.0|62.0|

