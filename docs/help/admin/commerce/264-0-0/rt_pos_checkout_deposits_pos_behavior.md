---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 416d0ad07289f94e12452a49904af2f956902744e25fba837b4380a716b00ee8
title: POS Deposit Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_deposits_pos_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_deposits_pos_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fac277294d46c05cca3e6b634e392535d91c7f9e228362d54775b4cacb29b703
description: Sales associates can view deposit details, initiate multitender flows, and adjust orders with deposits. Deposits are automatically calculated based on product and tax rules. The deposit details can be found in the TLogs, so merchants can locate tokenized information and shopper references.
products:
  - Commerce
release: "264"
---
# POS Deposit Behavior

Sales associates can view deposit details, initiate multitender flows, and adjust orders with deposits. Deposits are automatically calculated based on product and tax rules. The deposit details can be found in the TLogs, so merchants can locate tokenized information and shopper references.

## Sales

If a product added to the cart meets the rules set in the deposit configuration settings, the required deposit will be listed under the product details. To make a deposit, initiate the multitender flow.

The required deposit is the sum of the deposits for the products and tax. This deposit value can be edited, but if it's lower than the required amount, an error will be displayed. If using a credit card on an Adyen terminal, the screen asks for a shopper’s consent. This is because the app receives tokenized details from the Adyen terminal, requiring consent. If consent is given, the credit card can be used to pay the deposit. After the order is placed, the tokenized details can be found in the TLogs.

## Returns

When returning an order, the deposit details are listed under the product. For orders that haven't been completed yet (for example pick up later), the system checks their eligibility to cancel a return. If not eligible, the item is prevented from being returned (the toggle is disabled). However, for in-store products that have been paid in full, returns are allowed. If the order balance is zero, the return will be processed. If an amount is owed to the customer, it follows the normal return flow.

## Exchanges

If customers exchange for a higher-priced product, the deposit adjusts automatically to the full amount. For a lower-priced product, customers receive a refund for the difference instead.

## Editing Orders

When editing an order, the deposit details are listed under the product. Tap **Modify Order** to add products to the cart. Deposit details include the deposit paid and the balance required, displayed under the order total. If a product in the order is deleted, the order can be refunded if the deposit amount is greater than the minimum deposit. If a product is added to the cart, store associates can proceed with multitendering to complete the checkout.

## Reporting

Deposit details can be found in the TLogs under the attributes, "depositSummary", "requiredDeposit", "depositBalance", and "depositProductDetails". If the order has been tokenized with a credit card or Tap to Pay, the details can be found under the attribute, "cardToken". Merchants ‌use this token to make further payments. If a shopper reference is needed, merchants can use the "orderId" attribute, which can also be found in the TLogs.

## Known Issues & Restrictions

- Errors may occur when processing a refund and exchanging it for a new product.
- Deposit returns won’t function correctly without a deposit configuration.