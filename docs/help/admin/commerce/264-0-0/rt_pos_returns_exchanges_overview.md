---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd91737c63e6a1caf5c219c4144efbf41d77ffb6c4e8a82b844d50c05983056e
title: Returns & Exchanges in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_exchanges_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43863c337a75f8632d656a51ebdb1c1639b852ed8e5ef9919d41212ff2b1d973
description: Shoppers can return and exchange products in the POS app. Exchanges are defined by any return transaction that also includes a sale.
products:
  - Commerce
release: "264"
---
# Returns & Exchanges in Point of Sale

Shoppers can return and exchange products in the POS app. Exchanges are defined by any return transaction that also includes a sale.

## Prerequisites

- Modern POS App Build: 5.1.0 or above
- Platform Support: iPhone & iPad
- Integration Prerequisites: Configured Return Policy on CMS
- Offline Support: 5.12.2 or above

## Known Issues & Restrictions

- Adyen terminals are needed for credit card refunds offline.
- Refund fees aren’t supported offline.
- Not-on-file products can't be returned offline.
- You can’t return an order that hasn't synced with the backend yet.
- You can’t apply the order's tax-exempt in offline return. The exempted amount can be applied as a part of the product price override.

- **[Configure Adyen and CMS for Point of Sale Returns](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_config.htm&release=264.0.0&type=5)**  
    Configure Adyen and CMS settings so store associates can process returns in the Retail Cloud POS app. To avoid multiple refunds for the same customer, set a delay of 10 minutes for unreferenced refunds in your Adyen merchant account, and allow offline credit card refunds. Also, enable returns in the Returns Policies configuration and store settings within CMS.
- **[Returns & Exchanges POS App Flow](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_pos_flow.htm&release=264.0.0&type=5)**  
    Manage returns & exchanges in the POS App.
- **[Returns & Exchanges in Point of Sale FAQ](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_faq.htm&release=264.0.0&type=5)**  
    Review frequently asked questions about Returns & Exchanges in Point of Sale POS.