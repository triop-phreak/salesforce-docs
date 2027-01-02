---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ce57de5ab6ce324ed2927dfdf27d747456f629ec9ef7ff63f042acaede71e72
title: DRUpdatePaymentMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-drupdatepaymentmethod.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drupdatepaymentmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b269851bb3ae38ebb18feab59a67e4fb7b5c802a249a3b3a36a3312db45ae26
products:
  - Media
---

# DRUpdatePaymentMethod

This Omnistudio Data Mapper updates the payment method details for an account.

## Sample Input


```nolang
{
  "PaymentMethodId": "a3Q4W000000gYg6UAE",
  "Type": "Credit Card",
  "cardExpMonth": "08",
  "cardExpYear": "2022",
  "cardHolderName": "Raina Warner",
  "cardNumber": "553535353535353"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|cardExpMonth|Required|
|cardExpYear|Required|
|cardHolderName|Required|
|cardNumber|Required|
|PaymentMethodId|Required|
|Type|Required|

## Sample Output


```nolang
1- vlocity_cmt__PaymentMethod__c: a3Q4W000000gYg6UAE
```

## Called By

-   Workflow: Self care Billing Details page


    -   LWC: VplS360SelfCareBillingDetails.js


        -   Integration Procedure: VPL360_UpdatePaymentmethod


