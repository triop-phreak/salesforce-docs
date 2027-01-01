---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d725c8b0d49701c31e6e736138c28d64917b5f3ed547061537d1a60dc294c988
title: Set Item & Transaction Level Limits in the POS app
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_transaction_limits_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_transaction_limits_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: baf00ffc0e17dd2a16ab1c7ed1fc4f6ca5a1c71270ce5f580831d33469e0e281
description: Control discounts applied in your POS app by setting maximum limits for items and transactions. These limits are checked against the order total after promotions. Require manager approval if the order total exceeds the set maximum discount amount or percentage.
products:
  - Commerce
release: "264"
---
# Set Item & Transaction Level Limits in the POS app

Control discounts applied in your POS app by setting maximum limits for items and transactions. These limits are checked against the order total after promotions. Require manager approval if the order total exceeds the set maximum discount amount or percentage.

- Modern POS App Build: 8.9.1 or above
- Platform Support: iPhone & iPad
- Offline Support: No

For builds 8.9.1 and above, the maximum discount amount is checked for any dollar-off discount during checkout. Similarly, the maximum discount percentage is checked for any percentage-off discount.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This setting applies to both item and transaction levels (for example a $100 limit applies to both any specific item discount or a transaction discount).

1. In CMS, go to **Store Management** | **Store Settings** | **Cash**.
2. Under Transaction Limits, set the fields.
3. Click **Save**.