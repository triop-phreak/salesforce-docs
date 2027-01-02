---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfdd03b8438a260f448c718b8e1a441b36ccece63130cda10326fcece2e8c30b
title: VPL360_CreatePaymentIntent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-createpaymentintent.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-createpaymentintent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98ca108381ba0e229e4792f05e3c0c36c8c9b0e934143d78c5a1c05d9636657a
products:
  - Media
---

# VPL360_CreatePaymentIntent

This Integration Procedure creates a payment intent before a payment is made.

## Sample Input


```nolang
{
	"UserId": "0054W00000CRwmKQAT",
	"encryptedString": "FYdtYFOe6ybQXsN"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|encryptedString|Required|
|UserId|Required|

## Sample Output


```nolang
{
	"client_secret": "pi_dhdhgjdhdhlhhh"
}

```

## Called By

-   Flows:


    -   Web shop: Create Payment Intent

-   Components:


    -   LWC: vplS360StripePaymentIntegration.js


## Calls

-   Data Mapper: VPL360-DRFetchStripeCustId

-   Data Mapper: DRVerifyOrderAcount

-   HTTP Action: CreatePaymentIntent

-   Remote Action: DecryptOrder


    -   Class: VPLUserDetails

    -   Method: decryptInput


