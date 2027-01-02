---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd83a0b9a3cdc1ca973c0a6346c080a86054d4f0b38e0450365dc4487b3350d4
title: VPL360CSR_CreatePaymentIntentBillingCSR
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360csr-createpaymentintentbillingcsr.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360csr-createpaymentintentbillingcsr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 477d0e7f9825477bcb89b860a94b9fc357aa7229580482927528f7c36a198545
products:
  - Media
---

# VPL360CSR_CreatePaymentIntentBillingCSR

This Integration Procedure creates payment intent and billing with the amount to be debited from the payment method.

## Sample Input


```nolang
{
    "ContextId": "a1S4W000006A1tyUAC",
    "amount": "56"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|amount|Required|
|ContextId|Required|

## Sample Output


```nolang
{
  "payment_method": "pm_1I0meAKOGFB3U5JQ451BqPxf",
  "on_behalf_of": null,
  "next_action": null,
  "metadata": {},
  "livemode": false,
  "last_payment_error": null,
  "invoice": null,
  "description": null,
  "customer": "cus_Ic0euqbWnFYOg3",
  "currency": "inr",
  "created": 1608614738,
  "confirmation_method": "automatic",
  "client_secret": "pi_1I13NOKOGFB3U5JQ9FQIrKw1_secret_MKw1Ro8jwOAueYz1ZUCXJt2aD",
  "charges": {
    "url": "/v1/charges?payment_intent=pi_1I13NOKOGFB3U5JQ9FQIrKw1",
    "total_count": 0,
    "has_more": false,
    "data": [],
    "object": "list"
  },
  "capture_method": "automatic",
  "cancellation_reason": null,
  "canceled_at": null,
  "application_fee_amount": null,
  "application": null,
  "amount_received": 0,
  "amount_capturable": 0,
  "amount": 5600,
  "object": "payment_intent",
  "id": "pi_1I13NOKOGFB3U5JQ9FQIrKw1"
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

-   HTTP Action: ListAllPaymentmethods

-   HTTP Action: CreatePaymentIntent


