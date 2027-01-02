---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4708f4f9f037074a2884644f1be3802b56c5b39f057cb1636470ae1616a3c186
title: Billing Contact Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-billing-checkout-billing-contact-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-checkout-billing-contact-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45f80b554dfc4c51a0ad9625e413a252f66eb2a2b5e607268d527c38e6d0c20c
products:
  - Revenue Cloud
---

# Billing Contact Input

Input representation of billing contact details used when billingProfileId isn't provided. Creates the contact if it doesn't exist.

## JSON Example


```nolang
{
  "firstName": "Jane",
  "lastName": "Doe",
  "email": "jane.doe@example.com",
  "phone": "4155550100"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`email`|String|Email address of the billing contact.|Optional|68.0|
|`first​Name`|String|First name of the billing contact.|Optional|68.0|
|`last​Name`|String|Last name of the billing contact.|Optional|68.0|
|`phone`|String|Phone number of the billing contact.|Optional|68.0|

