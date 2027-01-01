---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4388863a9fc9f3ba27a3d812c54ab3bfd878b514984bd7c11bb9777d0bd6fcaf
title: Payment Methods for Order Management with B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_payment_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_payment_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20a8ef2b97993a5ad0c324418d42ef0dadb306b52704f5a1150ef0ff8ddf54c8
description: For B2C Commerce, the Order Management integration with Salesforce Payments supports credit cards, digital wallets, and non-card options, such as SEPA and iDEAL.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Payment Methods for Order Management with B2C Commerce

For B2C Commerce, the Order Management integration with Salesforce Payments supports credit cards, digital wallets, and non-card options, such as SEPA and iDEAL.

For a credit card payment, the payment method ID in the order data must match an entry in the Card Type picklist on the Card Payment Method object. If it matches, a card payment method record is created in Salesforce. You can’t customize the Card Type picklist.

For a digital wallet payment, the payment method ID in the order data must match this non-case-sensitive regular expression. If it matches, a digital wallet record is created in Salesforce.

```
paypal|visa_checkout|pay_by_check|.*(apple|google|android|amazon|ali).*(pay)*
```

To define a payment method other than a credit card or digital wallet, use the Alternative Payment Method object.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")