---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0913509bb1c573934c80f8f8c02d789861433e0a7655acdcb5058a237ce62ba6
title: Amend, Renew, or Cancel Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_promotions_amend_renew_or_cancel_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_promotions_amend_renew_or_cancel_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abc08f4646ee1950efeff0055fe67d2a4d172b2b527f661706f5025cbfb95763
description: See how promotions apply when you amend, renew, or cancel assets, including eligibility, pricing source, and when discounts appear.
products:
  - Revenue Cloud
release: "264"
---
# Amend, Renew, or Cancel Assets

See how promotions apply when you amend, renew, or cancel assets, including eligibility, pricing source, and when discounts appear.

- When you amend assets, Revenue Cloud shows eligible promotions only if the asset's pricing source is List Price or empty.
- On an amended quote with no changes, eligible promotions don't appear in the side panel. Make an edit — such as a quantity, attribute, or end date change — to view all coupon code and automatic promotions.
- For negative-quantity amendments and cancellations, Revenue Cloud doesn't show eligible promotions.
- When you amend assets where the pricing source is Last Transaction, the side panel doesn't show available promotions, but the product configurator does.
- Promotions are supported on the initial sale. When you amend a non-ramped asset that has a promotion, the pricing source determines the behavior. If the pricing source is Last Transaction (LTP), the promotion carries over. If the pricing source is List Price (LP), the line acts as a new sale line for promotion eligibility and application.
- Each time you apply a promotion during an initial sale, amendment, or renewal, Revenue Cloud creates an Asset Action Source Price Adjustment record for the asset. If you apply the same promotion or other promotions across multiple transactions, Revenue Cloud creates a separate Asset Action Source Promotion record for each transaction.
- During amendments, renewals, and cancellations, Revenue Cloud provides promotion-related discounts only if you make another pricing-impacting change, such as quantity or attributes. To apply a promotion without another change, update and then revert a pricing-impacting field such as quantity.