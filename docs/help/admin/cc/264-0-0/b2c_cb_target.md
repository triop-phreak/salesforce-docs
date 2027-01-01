---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5142b502546118499a7d02ffc2983d85983bf52c84c8225883597948fe549485
title: Set Targeting Rules for a Content Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cb_target.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cb_target.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ece3de0261fb963723c2bf6772e6b9fd9137305defc9548dc8766935acd7a2c
description: Control when a B2C Commerce content block appears, and who sees it. Add the content block to a campaign or promotion, or apply custom targeting rules.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Targeting Rules for a Content Block

Control when a B2C Commerce content block appears, and who sees it. Add the content block to a campaign or promotion, or apply custom targeting rules.

To set targeting rules, your role includes the Manage\_All\_Libraries functional permission in the organization context, or Manage\_Site\_Library in the context of the site.

Each content block supports one top-level targeting rule. A new targeting rule replaces any existing rule on the content block. To apply targeting rules to multiple content blocks, see [Apply Bulk Actions to Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_bulk_actions.htm&release=264.0.0&type=5 "Select multiple B2C Commerce content blocks and apply targeting or scheduling rules to all of them at once. Bulk actions reduce the time required to manage seasonal campaigns and sitewide content updates.").

Set targeting for a content block from the Content Blocks module or from Page Designer when you select the content block on a page.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Content Blocks**.
2. Find and click the content block that you want to target.
3. Click the **Targeting** tab.
4. Select a targeting method:
    - **Add to Campaign**—assign the content block to an existing [campaign](https://help.salesforce.com/s/articleView?id=cc.b2c_campaigns_and_promotions.htm&release=264.0.0&type=5 "In the Business Manager Online Marketing module, create campaigns and A/B tests that act as wrappers, containing experiences that include promotions, content slots, and sorting rules. Slot configurations and sorting rules, however, don't require assignment to campaigns or A/B tests to take effect. Slot configurations can be scheduled outside the context of an A/B test. A default sorting rule can be set for a category in a storefront catalog outside the context of a campaign or A/B test."). The campaign determines the schedule and customer group targeting.
    - **Add to Promotion**—assign the content block to an existing [promotion](https://help.salesforce.com/s/articleView?id=cc.b2c_campaigns_and_promotions.htm&release=264.0.0&type=5 "In the Business Manager Online Marketing module, create campaigns and A/B tests that act as wrappers, containing experiences that include promotions, content slots, and sorting rules. Slot configurations and sorting rules, however, don't require assignment to campaigns or A/B tests to take effect. Slot configurations can be scheduled outside the context of an A/B test. A default sorting rule can be set for a category in a storefront catalog outside the context of a campaign or A/B test."). The promotion determines the schedule and customer group targeting.
    - **Custom Targeting**—configure custom targeting rules, including schedule (start and end date and time), [customer group](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_customer_group.htm&release=264.0.0&type=5 "Create and edit customer groups and assign customers to them for marketing."), and target locale. The times correspond to the time zone of your site.
5. Configure the targeting details based on the method that you selected.
6. Click **Apply**.
7. Click **Save**.