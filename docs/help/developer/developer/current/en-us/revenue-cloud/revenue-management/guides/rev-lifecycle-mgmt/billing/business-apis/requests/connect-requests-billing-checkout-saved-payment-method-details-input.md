---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb52ec4c5579aade5b4f82173b544f80ab7bbb4e797af5cbfdf8f648fc983bfa
title: Saved Payment Method Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-billing-checkout-saved-payment-method-details-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-checkout-saved-payment-method-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a0c0cab12df1712576192b7d69e44d1bcfc2329fd4d28e571ce9fa2988b6cfb
products:
  - Revenue Cloud
---

# Saved Payment Method Details Input

Input representation of the details required to create a saved payment method during checkout.

## JSON Example


```nolang
{
  "gatewayToken": "tok_1NxyzAbcDef",
  "type": "Card",
  "name": "Corporate Visa",
  "gatewayReference": "pm_1NxyzAbcDef",
  "merchantAccount": "0MAxx0000004C9A"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`gateway​Reference`|String|Reference ID of the payment method at the gateway.|Optional|68.0|
|`gateway​Token`|String|Token that represents the saved payment method at the gateway.|Required|68.0|
|`merchant​Account`|String|ID of the merchant account associated with the payment method.|Optional|68.0|
|`name`|String|Name of the saved payment method.|Optional|68.0|
|`type`|String|Type of the saved payment method. Valid values are `Card`, `Us_bank_account`, `Sepa_debit`, `Ideal`, `Bancontact`, `Bacs_debit`, `Au_becs_debit`, or `Amazon_pay`.|Required|68.0|

