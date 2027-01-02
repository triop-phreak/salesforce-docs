---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17cc547fb0498d3498fa1f423d6324737acfeca1511bc5f5d9afffc9c6e0b6b8
title: VPL360CSR_getPaymentMethodsCSR
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360csr-getpaymentmethodscsr.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360csr-getpaymentmethodscsr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50f6f64d6e3e34ed66f141a98ac4909141000b705aec574a87de73708d0554f3
products:
  - Media
---



# VPL360CSR_getPaymentMethodsCSR

This Integration Procedure gets card or payment details.

## Sample Input


```nolang
{
    "ContextId": "a1S4W000006A1ZyUAK"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|ContextId|Required|


## Sample Output


```nolang
{
  "brand": "visa",
  "card": "4242",
  "country": "US",
  "exp_month": 4,
  "exp_year": 2024
}
```

## Called By

-   Flows


    -   Agent console: Payment

-   Components:


    -   Omniscript: vpls360csr_BuyAddonsV3_English

    -   Omniscript: vpls360csr_ChangeBasePackage_English


## Calls

-   Data Mapper: vpls360Csr-FetchAccountFromInteraction

-   Data Mapper: VPL360csr-DRFetchStripeCustId

-   HTTP Action: GetPaymentMethodFromStripe


