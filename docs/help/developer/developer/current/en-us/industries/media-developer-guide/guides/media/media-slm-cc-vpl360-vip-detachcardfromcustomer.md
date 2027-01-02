---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12a81af7839a9a22da187c8a889cdbe0f65356d2df8ba870f95eb7dc0fd06c58
title: VPL360_VIP_DetachcardFromCustomer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-vip-detachcardfromcustomer.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-vip-detachcardfromcustomer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9b42365695a0433e4c6dff0ea8fcd906233f91340e774b154849c976674cee2
products:
  - Media
---

# VPL360_VIP_DetachcardFromCustomer

This Integration Procedure detaches the card used for payment from the subscriber's account.

## Sample Input


```nolang
{
	"UserId": "0054W00000DMONMQA5"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|UserId|Required|

## Sample Output

The credit card is removed from the customer account at the payment gateway, and a list of all Payment Methods is returned.

## Called By

-   Flows:


    -   Self care: Billing Details Page

-   Components:


    -   LWC: vplS360SelfCareBillingDetails.js


## Calls

-   Data Mapper: VPL360-DRFetchStripeCustId

-   HTTP Action: ListAllPaymentmethods

-   HTTP Action: DetachCardFromCustomer


