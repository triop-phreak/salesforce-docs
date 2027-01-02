---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1695473024e8b041074184035ecc8c4a0276a97889d0d1fcb864728396c3cbdc
title: VPLS360_UpdateBillingShipping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360-updatebillingshipping-x.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-updatebillingshipping-x.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1138bc8e97d57df618e5b3f85e142faf4331875d8e3714379551cad3092c85fc
products:
  - Media
---

# VPLS360_UpdateBillingShipping

This Integration Procedure enables the user to click on Ship to address and update only the shipping address.

## Sample Input


```nolang
{
    "AccountId": "0014W0000216IJmQAM",
    "AccountShippingState": "Kar",
    "AccountShippingStreet": "HSR",
    "AccountShippingZip": "123123",
    "AccountShippingcity": "Bng",
    "AccountShippingZipCustomerName": "test123"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|
|AccountShippingcity|Required|
|AccountShippingState|Required|
|AccountShippingStreet|Required|
|AccountShippingZip|Required|
|AccountShippingZipCustomerName|Required|

## Sample Output


```nolang
Updated Account Shipping details.

```

## Called By

-   Flows:


    -   Web shop: Shipping Address

-   Components:


    -   LWC: VplS360AccountSignup


## Calls

-   HTTP Action: UpdateShippingAddress


