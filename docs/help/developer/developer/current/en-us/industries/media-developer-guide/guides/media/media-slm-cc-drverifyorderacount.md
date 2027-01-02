---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6de5165a23bbf48311022b1c9ee6aedc4af1c1c9aa743a5bb34294f63ed5bf2b
title: DRVerifyOrderAcount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-drverifyorderacount.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drverifyorderacount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f801ee4b28acf37de539416f21f6a53b10c3264ef69067b73e9829d589f53a32
products:
  - Media
---

# DRVerifyOrderAcount

This Omnistudio Data Mapper gets the total amount for an order.

## Sample Input


```nolang
{
    "AccountId": "0014W000029kBVyQAM",
    "OrderId": "8014W000002MbVjQAK"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|
|OrderId|Required|

## Sample Output


```nolang
{
  "TotalAmount": 7.5,
  "OrderId": "8014W000002MbVjQAK",
  "OneTimeTotal": 0
}

```

## Called By

-   Workflow: Create Payment Intent


    -   LWC: vplS360StripePaymentIntegration.js


        -   Integration Procedure: VPL360_CreatePaymentIntent

-   Workflow: Agent Console Payment Flow


    -   Omniscript: vpls360csr_BuyAddonsV3_English


        -   Omniscript: vpls360csr_ChangeBasePackage_English


            -   Integration Procedure: VPL360CSR_CreatePaymentIntentCSR


