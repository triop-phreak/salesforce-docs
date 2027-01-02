---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75a6addc1eb91ba1f316c70ede6b315fdf40b63a445bad2c8e254d61c66fab72
title: VPL360_CsrBasepackretrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-csrbasepackretrieve.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-csrbasepackretrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8b4936db0746b19a5749437f5cc80391d39194ff410c07572470a6a3def6504
products:
  - Media
---

# VPL360_CsrBasepackretrieve

This Integration Procedure retrieves and filters products that the customer has not purchased before.

## Sample Input


```nolang

{
    "AccountId": "0014W000029kBVyQAM",
    "cartId": "8014W000000lIYFQA2"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|
|cartId|Required|

## Sample Output


```nolang

{
  "results": {
    "removedProductList": [
      "VPL-ShippingFee",
      "VPL-PlayPlus",
      "VPL-Platform",
      "VPL-STBStandard",
      "VPL-ActivationFee",
          ],
    "filteredResult": [
      {
        "Type": "PACKAGE",
        "SubType": "BASE",
        "Id": "01t4W00000CYESvQAP",
        "Description": "An extensive amount of the most popular channels that people love.",
        "RecurringPrice": "$15",
        "IsActive": true,
        "Name": "Play",
        "UnitPrice": "0.00",
        "ProductCode": "VPL-Play",
        "PriceBookEntryId": "01u4W00000B994jQAB"
      }
],
    "errorCode": "INVOKE-200",
    "error": "OK"
  }
}
```

## Called By

-   Flows:


    -   Agent console: Change Base Package

-   Components:


    -   Omniscript: vpls360csrChangeBasePackage


## Calls

-   Remote Action:


    -   Class: vlocity_cmt.CpqAppHandler

    -   Method: getCartsProducts

-   Remote Action:


    -   Class: VPL360ShopAddOn

    -   Method: filterProducts

-   Data Mapper: vpls360Csr-FormatProductList


