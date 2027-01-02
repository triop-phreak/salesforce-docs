---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7252f4abf8051b0dc7b571a7da1c9fa8e679c7a0989d6b1021c7ef477bdbfc7
title: VPL360CSR_CreatePaymentIntentCSR
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360csr-createpaymentintentcsr.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360csr-createpaymentintentcsr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8ba6c3a9e5bc9e9ec67cf12c61980b759c839c4c4c9eda725d3b00a559c3cbd
products:
  - Media
---

# VPL360CSR_CreatePaymentIntentCSR

This Integration Procedure creates the payment intent for the customer in Stripe and fetches the client secret key to complete the payment.

## Sample Input


```nolang
{
    "AccountId": "0014W00002BvqD1QAJ",
    "cartId": "8014W000000lIZNQA2"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|
|cartId|Required|

## Sample Output


```nolang
{
  "client_secret": "pi_1I134AKOGFB3U5JQFT9JDyzo_secret_PtqY6ZAHekxGt1wkV5MnYmvO2"
} 

```

## Called By

-   Flows


    -   Agent console: Payment

-   Components:


    -   Omniscript: vpls360csr_BuyAddonsV3_English

    -   Omniscript: vpls360csr_ChangeBasePackage_English


## Calls

-   Data Mapper: DRVerifyOrderAccount

-   Data Mapper: VPL360csr-DRFetchStripeCustId

-   HTTP Action: ListAllPaymentmethods

-   HTTP Action: CreatePaymentIntent


