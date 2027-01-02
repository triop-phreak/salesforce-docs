---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34f536ec4414e10eaccde97cdecb2fe3b763a0170fc3a51408622b604243d2d8
title: DRLoadPaymentMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-drloadpaymentmethod.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drloadpaymentmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ede57db9ba65d58254f34242a77144605e27002beb7e302801cff28c322683be
products:
  - Media
---

# DRLoadPaymentMethod

This Omnistudio Data Mapper loads the payment method details in the record.

## Sample Input


```nolang
{
  "AccountId": "0014W00002AGmzOQAT",
  "Type": "Credit Card",
  "cardExpMonth": "08",
  "cardExpYear": "2022",
  "cardHolderName": "Test Name",
  "cardNumber": "4242424242424242"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|itemId|Required|

## Sample Output


```nolang
1- vlocity_cmt__PaymentMethod__c: a3Q4W000000gYg6UAE
```

## Called By

-   Workflow: Self care Billing Details page


    -   LWC: vplS360SelfCareBillingDetails.js


        -   Integration Procedure: VPL360_CreatePaymentmethod


