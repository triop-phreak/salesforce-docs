---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b94a48a3032b57739988492e1740270e3532338545131a10e1f782ce3bff72c8
title: DRFetchPaymentMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-drfetchpaymentmethod.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drfetchpaymentmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e7dd8d0eb2f789c2b6acdf802e04f653cefc108b954d37fd2293c00b631d77e
products:
  - Media
---

# DRFetchPaymentMethod

This Omnistudio Data Mapper fetches the payment method records for an account.

## Sample Input


```nolang
{
    "PaymentMethodId": "a3Q4W000000gYg6UAE"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|PaymentMethodId|Required|

## Sample Output


```nolang
{
  "PaymentMethod": {
    "Id": "a3Q4W000000gYg6UAE",
    "CardNumber": "4242424242424242",
    "CardHolderName": "Test Name",
    "AccountId": "0014W00002AGmzOQAT"
  }
}
```

## Called By

-   Workflow: Self care Billing Details page


    -   LWC: vplS360SelfCareBillingDetails.js


        -   Integration Procedure: VPL360_UpdatePaymentmethod


