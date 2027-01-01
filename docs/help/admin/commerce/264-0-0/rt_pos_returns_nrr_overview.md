---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3908c1c44e424e3bb46d9b6aec5ee5516d761e456a07439fe1bc366af69636da
title: No Profile, No Card, No Receipt Returns (NRR) in POS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_nrr_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_nrr_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae1f6e795e8c0d456e1ebfc732dcb5b502a2023a14f19f22a361c1d8418311d3
description: Allow returns for customers who don’t have a purchase receipt or a customer profile. No Profile, No Card, No Receipt Returns (NRR) in Point of Sale are performed at the lowest historical price and only if the returning item is still available in the system.
products:
  - Commerce
release: "264"
---
# No Profile, No Card, No Receipt Returns (NRR) in POS

Allow returns for customers who don’t have a purchase receipt or a customer profile. No Profile, No Card, No Receipt Returns (NRR) in Point of Sale are performed at the lowest historical price and only if the returning item is still available in the system.

These returns and exchanges are supported as part of NRR:

- Returning an item or multiple items
- Returning item(s) along with a purchase where a customer still gets a refund
- Returning item(s) along with a purchase where a customer makes a payment
- Even exchanges for an item or multiple items
- Even exchanges for item(s) with purchase

For receipted returns, see [Set Up and Configure Returns Policy](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_set_up_and_configure_returns_policy.htm&release=264.0.0&type=5 "Configure store return policies for online and offline support in the Point of Sale app. You can create a policy for outlet stores and regular stores.").

## Known Issues & Restrictions

**Tax Displayed on ‘Return Selected Product’ Page and on Return Cart Page Are Different**

If a customer returns a product that was part of an order taxed at a specific rate based on a taxable amount threshold, and the product price doesn't surpass this threshold, the originally applied tax can't be added and needs to be part of the product price override. For example, let’s say you have a specific tax that is only applied if the total order amount is greater than $200. If you want to return one of the $50 items, we can't tell you the tax on that item because we don't have the total order amount.

**TLog Displays Incorrect Tender Information in Successful Orders**

For exchanges without a receipt, a proxy order (placeholder order) is created with a placeholder tender, and then the proxy order is exchanged. Hence, the placeholder tender is carried forward to an exchanged order. Depending on the order of Tender Types in your CMS’s Return Policy Configuration, the first tender under the No Receipt Return configuration is used as a placeholder tender during an exchange.

- **[Configure No Profile, No Card, No Receipt Returns (NRR) in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_nrr_configure.htm&release=264.0.0&type=5)**  
    Enable a flexible return process in CMS without requiring a physical receipt or customer profile. Customers can return products based on a simple search, and you can set preferred refund methods and customize the NRR layout for efficient handling.
- **[NRR POS App Flow](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_nrr_pos_flow.htm&release=264.0.0&type=5)**  
    Conduct returns for customers with no profile or no receipts in the POS app app.
- **[Get to Know No Profile, No Card, No Receipt (NRR) Returns](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_nrr_faq.htm&release=264.0.0&type=5)**  
    No Profile, No Card, No Receipt (NRR) returns allow retailers to process returns without the original order details. Point of Sale creates a new staged order with the items for return, which enables processing returns or exchanges, even without a receipt. Refunds for NRR returns are issued using the tender configured in the NRR policy.