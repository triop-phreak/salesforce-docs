---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fe9fda6ea543b75305e47156edea312bb2e9d23d5e43d5a19f0e7ef6fb0019d
title: Request for Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_request_for_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_request_for_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9e786263fea866fbd4e3c8af2b39bfbc2eadd88cb11ba86024836cff12a753c
description: With Request for Quote, buyers in B2B stores can request quotes for complex or high-value purchases directly from their cart. You can review and manage the quotes in Sales Cloud or Revenue Cloud. This streamlined negotiation process provides insights into buyer intent to help you close deals faster. Promotions and coupons don't apply to carts containing quoted items.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Request for Quote

With Request for Quote, buyers in B2B stores can request quotes for complex or high-value purchases directly from their cart. You can review and manage the quotes in Sales Cloud or Revenue Cloud. This streamlined negotiation process provides insights into buyer intent to help you close deals faster. Promotions and coupons don't apply to carts containing quoted items.

The process involves these stages:

- The buyer adds products to the cart and submits a quote request with quantities and target pricing.
- The sales reps review and update pricing, discounts, quantities, or status. Buyers see the status updates on the store.
- After the sales rep approves the quote, the buyer can either accept the quote and proceed to purchase or renegotiate it. If the buyer accepts the quote, the quoted items are added to the cart at the approved price. If the buyer chooses to renegotiate, they can add comments, and the sales rep reviews the request again.

For subscription products, keep these considerations in mind:

- Quantity increases and renewals of quote-based subscriptions retain the original quoted price.
- After a buyer purchases a subscription product from a quote, the buyer can't independently cancel the subscription or decrease the quantity of the subscription. To cancel or decrease the quantity, the buyer must contact the merchant. The merchant can then cancel the subscription or decrease the subscription quantity on the buyer's behalf.
- Buyers can't request a new quote for an existing, active subscription.

- **[Set Up Quotes in B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_setup_request_for_quote.htm&release=264.0.0&type=5)**  
    Configure your store so that buyers can request quotes from the cart and track quote statuses.
- **[Manage Quotes in a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_manage_quotes.htm&release=264.0.0&type=5)**  
    View and manage the quotes received from buyers.