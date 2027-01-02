---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb343e93252c7b214520c968119b22afaaf9c22a522b1485849cdc8d097992cf
title: VPL360_CreatePaymentmethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-createpaymentmethod.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-createpaymentmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e04a820f9edfcc4cbaf58b44fb6904b78cf602d31a734f940efe9449a4d52df0
products:
  - Media
---

# VPL360_CreatePaymentmethod

This Integration Procedure is used in the self care portal to create the payment card details.

## Sample Input


```nolang
{
	"AccountId": "0014W00002Buu2OQAR",
	"cardExpMonth": "08",
	"cardExpYear": "2022",
	"cardNumber": "4242424242424242",
	"cvc": "336"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|
|cardExpMonth|Required|
|cardExpYear|Required|
|cardNumber|Required|
|cvc|Required|

## Sample Output


```nolang
{
	"ActualTime": 785,
	"CpuTime": 356,
	"vlocity_cmt__PaymentMethod__c_1": [{
		"UpsertSuccess": true,
		"Id": "a3Q4W000000gYc9UAE",
		"vlocity_cmt__MethodType__c": "Credit Card",
		"vlocity_cmt__ExpirationYear__c": "2022",
		"vlocity_cmt__ExpirationMonth__c": "08",
		"vlocity_cmt__CardNumber__c": "4242424242424242",
		"vlocity_cmt__AccountId__c": "0014W00002Buu2OQAR"
	}],
	"error": "OK",
	"responseType": "SObject"
}

```

## Called By

-   Flows:


    -   Self care: Billing Details Page

-   Components:


    -   LWC: vplS360SelfCareBillingDetails.js


## Calls

-   Data Mapper: FetchAPIFromVPLMetadata

-   Data Mapper: DRLoadPaymentMethod

-   HTTP Action: ValidateCreditCard


