---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ac45aac167b9ffc22c56191f49f8d4548488b4e27c10ad2fe6a0943faef8919
title: Billing Checkout Customer Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-billing-checkout-customer-details-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-checkout-customer-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81996e3f6952df5eb3c8a67b7e3289371da2dc5988376f84066e103363de0d3f
products:
  - Revenue Cloud
---

# Billing Checkout Customer Details Input

Input representation of customer details used to create a customer when accountId isn't provided.

## JSON Example


```nolang
{
  "companyName": "Acme Corporation",
  "currencyIsoCode": "USD",
  "email": "billing@acme.example.com",
  "website": "https://www.acme.example.com"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`company​Name`|String|Name of the customer's company.|Optional|68.0|
|`currency​Iso​Code`|String|ISO currency code for the customer.|Optional|68.0|
|`email`|String|Email address of the customer.|Optional|68.0|
|`website`|String|Website of the customer.|Optional|68.0|

