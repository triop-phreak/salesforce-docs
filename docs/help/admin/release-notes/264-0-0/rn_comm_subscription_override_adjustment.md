---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75622d6393441e1f5d8000f311a93ba5aefa4b1c407180665086ced1bb58ab16
title: Set Exact Prices for Subscription Products with Override Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comm_subscription_override_adjustment.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_subscription_override_adjustment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30538180be3fbf72b44d4a4bbb6b597de692b16ed8beda9a3439e1c77f53e290
description: Set a fixed selling price for subscription products instead of calculating a discount from the current product price. Use the Override adjustment type to specify the exact price for each product selling model.
products:
  - Cross Cloud
release: "264"
---
# Set Exact Prices for Subscription Products with Override Adjustments

Set a fixed selling price for subscription products instead of calculating a discount from the current product price. Use the Override adjustment type to specify the exact price for each product selling model.

**Where:** This change applies to B2B Commerce in Enterprise, Unlimited, and Developer editions with Revenue Cloud Advanced Edition.

**How:** In Store Settings, turn on **Advanced Pricing for Commerce Powered by Revenue Cloud**. When you create or edit a Price Adjustment Tier, select **Override** as the tier type, and select a product selling model for the subscription product.

#### See Also

- [_Salesforce Help_: Set Up Tiered Pricing for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_pas.htm&language=en_US)