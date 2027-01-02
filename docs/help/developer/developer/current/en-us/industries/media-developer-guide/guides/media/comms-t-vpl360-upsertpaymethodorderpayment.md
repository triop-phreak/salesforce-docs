---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98f5daa09a7ea5808557af2c95195b298233be7bfb839d93f4a0d5d568b751e0
title: VPL360_UpsertPayMethodOrderPayment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-upsertpaymethodorderpayment.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-upsertpaymethodorderpayment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98b79144dc38b0f5cd274a89d5b0bd68bed31f862d0bc3cf0b53a7b9eac41a56
products:
  - Media
---

# VPL360_UpsertPayMethodOrderPayment

This Integration Procedure saves the Order Payment and Payment Method objects.

## Sample Input


```nolang
{
	"Type": "payment_intent.succeeded",
	"CreatedDate": "2020-11-04T11:16:30.000Z",
	"EventId": "evt_1HjjycKOGFB3U5JQ2sIYz9nt",
	"capture_method": "automatic",
	"Customer": "cus_IPY1hRh7iVsOo5",
	"PaymentReceived": "2589",
	"PaymentIntentId": "pi_1HjjybKOGFB3U5JQK4m3Xw9V",
	"OrderId": "8014W000001ZG0DQAW",
	"AccountId": "0014W00002AWE4EQAX",
	"PaymentMethod": "card_1HifbFKOGFB3U5JQmq1KoLGS"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|
|capture_method|Required|
|CreatedDate|Required|
|Customer|Required|
|EventId|Required|
|OrderId|Required|
|PaymentIntentId|Required|
|PaymentMethod|Required|
|PaymentReceived|Required|
|Type|Required|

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

-   Data Mapper: DRLoadOrderPayment

-   Remote Action: UpdatePaymentMethod


    -   Class: VPLUserDetails

    -   Method: updatePaymentMethod


