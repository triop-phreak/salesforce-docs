---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17e9df7e51e5f60bbe6d476730407a09caede51745ff79db5335ec0e1ba3c6db
title: Configure Multiple Promotion Qualifiers for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_using_multiple_promotion_qualifiers.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_using_multiple_promotion_qualifiers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cacfa0d12bf426b7842c239c44eb86931c3dbec2f674ddd956118a3e9686290a
description: Create promotions that require the shopper to meet multiple qualifying conditions. For these qualifiers to apply, create a campaign and configure the promotion qualifier settings for that campaign.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Multiple Promotion Qualifiers for B2C Commerce

Create promotions that require the shopper to meet multiple qualifying conditions. For these qualifiers to apply, create a campaign and configure the promotion qualifier settings for that campaign.

Use the qualifiers and promotions you configured to create a campaign.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Online Marketing** | **Campaigns**.
2. Open a campaign.
3. Under Experiences, expand the Promotions.
4. In the `Required Qualifiers` column, select the conditions.
    - **Any** (default)—the customer must satisfy at least one of the selected qualifiers (coupon, source code, or customer group).
    - **All**—the customer must satisfy all the selected qualifiers (coupon, source code, and customer groups).

#### See Also

- [_Trailhead_: Salesforce B2C Commerce Campaigns and Promotions](https://trailhead.salesforce.com/en/content/learn/modules/b2c-campaigns-and-promotions)