---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2176625798eb10f7c4527790c1cf48649ac761719f3b6f0b5ef5922058c31a5b
title: VPL360_CreatePaymentIntentBilling
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-createpaymentintentbilling.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-createpaymentintentbilling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e08eca595c67ce36d668107c771d274c8b4613f0b6c0e387b39fb78455c6a194
products:
  - Media
---

# VPL360_CreatePaymentIntentBilling

This Integration Procedure creates payment intent for the Pay Now billing section in Self care.

## Sample Input


```nolang
{
    "UserId": "0054W00000DUQ68",
    "amount": "56"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|amount|Required|
|UserId|Required|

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

-   Flows:


    -   Self care: Payment Integration

-   Components:


    -   LWC: vplS360StripePaymentIntegration.js


## Calls

-   Data Mapper: VPL360-DRFetchStripeCustId

-   Data Mapper: DRVerifyOrderAcount

-   HTTP Action: Stripe/payment_intents

-   HTTP Action: Stripe/payment_methods

-   Remote Action:


    -   Class: VPLUserDetails

    -   Method: decryptInput


