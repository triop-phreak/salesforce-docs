---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc6823103b5fa1c3330f9e92124e52b9f7b7b97cb41888da6d51ed012a6f5a4c
title: Create Orders from Stored Information with Salesforce Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_improved_subscription_support_with_salesforce_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_improved_subscription_support_with_salesforce_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb556a3957dd34a02d1e121ddc6c3c7d632dd6d328a7367c8177bd6695a5c909
description: Each time an order is placed, you can reuse the payment details, payer’s stored payment credentials, or off-session tokens from a previous payment.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create Orders from Stored Information with Salesforce Payments

Each time an order is placed, you can reuse the payment details, payer’s stored payment credentials, or off-session tokens from a previous payment.

How: To create an order from a previous order, use the _SalesforcePaymentsMgr.confirmPaymentIntent (order, paymentMethod, statementDescriptor)_ class and method from the B2C Commerce Script API. Data from the previous order is retrieved to create the order. No customer interaction is required.