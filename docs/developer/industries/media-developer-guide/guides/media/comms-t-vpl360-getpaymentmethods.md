---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52ad08c0106c6ea4bfe271085b57533406664437ddfce9d9a461dd2c27935ca2
title: VPL360_getPaymentMethods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-getpaymentmethods.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-getpaymentmethods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92a435106e654585f75cf480b03da6d8f2513371856aeecede340f11fdbc78ca
products:
  - Media
---

# VPL360_getPaymentMethods

This Integration Procedure fetches payment details such as the subscriber's credit card information from Stripe

## Sample Input


```nolang
{
	"AccountId": "0014W00002Buu2OQAR"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|

## Sample Output


```nolang
{
  "brand": "visa",
  "card": "4242",
  "country": "US",
  "exp_month": 4,
  "exp_year": 2024
}
```

## Called By

-   Flows:


    -   Self care: Billing Card on Overview Page

-   Components:


    -   LWC: vplS360SelfCareOverviewBillingCard.js

    -   LWC: vplS360SelfCareBillingDetails.js


## Calls

-   Data Mapper: VPL360csr-DRFetchStripeCustId

-   HTTP Action: GetPaymentMethodFromStripe


