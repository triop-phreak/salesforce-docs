---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1d1250047a6eac49409e5bf842b13b39bf3ce6d4406f4d240cbe935d6260a21
title: VPL360_ListenStripeWebhookV2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-listenstripewebhookv2.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-listenstripewebhookv2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6684c816db8b18b175691e23757dfd7ae9e923a109bf2b1ba650b12f26acfc86
products:
  - Media
---

# VPL360_ListenStripeWebhookV2

This Integration Procedure is exposed as a REST service. It listens to the payment gateway.

## Sample Input

This Integration Procedure accepts sample input in the format received from the Stripe payment gateway.

## Sample Output


```nolang
{
  "OrderId": "",
  "OrderPaymentId": "a5i4x0000000QIZAA2",
  "PaymentMethodId": "a4m4x0000000Yq1AAE",
  "Upsert": "Success"
}
```

## Called By

-   Flows:


    -   Web shop: Webhook Integration Procedure that listens to Stripe


## Calls

-   Data Mapper: DRTransformFromStripe

-   Integration Procedure: VPL360_UpsertPayMethodOrderPayment

-   Remote Action: ValidateStripeSignature


    -   Class: PaymentGtwWebHookListener

    -   Method: validateStripeSignature


