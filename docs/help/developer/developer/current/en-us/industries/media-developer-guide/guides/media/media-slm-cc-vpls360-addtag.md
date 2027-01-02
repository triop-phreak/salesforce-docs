---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a81ad30b8d1479e54210e1ac51c440a014e621d54a6b2a36d52d2b67a85e1087
title: VPLS360_addTag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360-addtag.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-addtag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ebd1d2c1fea3367856c23f47400ac02593237c48a14cfeaa195ed355c71d632
products:
  - Media
---

# VPLS360_addTag

This Integration Procedure adds HTML tags so that the order confirmation mail sent to the subscriber has proper padding and spacing.

## Sample Input


```nolang
{    
"QuoteLineItems": {
        "Products": [
            {
                "ChargeType": "Recurring",
                "CurrencyCode": "USD",
                "Frequency": "Monthly",
                "OneTimeCharge": 0,
                "ProductName": "Play Disney",
                "Quantity": 1,
                "RecurringCharge": 15
            },
            {
                "ChargeType": "One-time",
                "CurrencyCode": "USD",
                "OneTimeCharge": 0,
                "ProductName": "STB Standard",
                "Quantity": 1,
                "RecurringCharge": 0
            },
            {
                "ChargeType": "One-time",
                "CurrencyCode": "USD",
                "OneTimeCharge": 15,
                "ProductName": "Activation Fee",
                "Quantity": 1,
                "RecurringCharge": 0
            },
            {
                "OneTimeCharge": 15,
                "ProductName": "ShippingFee",
                "Quantity": 1,
                "RecurringCharge": 0
            },
            {
                "ChargeType": "Recurring",
                "CurrencyCode": "USD",
                "Frequency": "Monthly",
                "OneTimeCharge": 0,
                "ProductName": "Play Movies",
                "Quantity": 1,
                "RecurringCharge": 5
            },
            {
                "ChargeType": "Recurring",
                "CurrencyCode": "USD",
                "Frequency": "Monthly",
                "OneTimeCharge": 0,
                "ProductName": "Play Mobile",
                "Quantity": 1,
                "RecurringCharge": 10
            },
            {
                "ChargeType": "Recurring",
                "CurrencyCode": "USD",
                "Frequency": "Monthly",
                "OneTimeCharge": 0,
                "ProductName": "UHD",
                "Quantity": 1,
                "RecurringCharge": 5
            },
            {
                "ChargeType": "Recurring",
                "CurrencyCode": "USD",
                "Frequency": "Monthly",
                "OneTimeCharge": 0,
                "ProductName": "Play",
                "Quantity": 1,
                "RecurringCharge": 15
            },
            {
                "ChargeType": "Recurring",
                "CurrencyCode": "USD",
                "Frequency": "Monthly",
                "OneTimeCharge": 0,
                "ProductName": "Screen Plus",
                "Quantity": 1,
                "RecurringCharge": 10
            },
            {
                "ChargeType": "One-time",
                "CurrencyCode": "USD",
                "OneTimeCharge": 29,
                "ProductName": "STB Mini",
                "Quantity": 2,
                "RecurringCharge": 0
            }
        ]
    }
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|Products|Required|
|QuoteLineItems|Required|

## Sample Output


```nolang
<tr><td >Play Disney</td><td>$15.00</td><td>$0.00</td><td>Monthly</td><tr><tr><td >STB Standard</td><td>$0.00</td><td>$0.00</td><td>One-time</td><tr><tr><td >Activation Fee</td><td>$0.00</td><td>$15.00</td><td>One-time</td><tr><tr><td >ShippingFee</td><td>0.00</td><td>15.00</td><td></td><tr><tr><td >Play Movies</td><td>$5.00</td><td>$0.00</td><td>Monthly</td><tr><tr><td >Play Mobile</td><td>$10.00</td><td>$0.00</td><td>Monthly</td><tr><tr><td >UHD</td><td>$5.00</td><td>$0.00</td><td>Monthly</td><tr><tr><td >Play</td><td>$15.00</td><td>$0.00</td><td>Monthly</td><tr><tr><td >Screen Plus</td><td>$10.00</td><td>$0.00</td><td>Monthly</td><tr><tr><td >STB Mini</td><td>$0.00</td><td>$58.00</td><td>One-time</td><tr><tr><td >Play Disney</td><td>$15.00</td><td>$0.00</td><td>Monthly</td><tr><tr><td >STB Standard</td>
<td>$0.00</td><td>$0.00</td><td>One-time</td><tr>

```

## Called By

-   Flows:


    -   Web shop: Order confirmation

-   Components:


    -   Integration Procedure: VPLS360_notifyUser


