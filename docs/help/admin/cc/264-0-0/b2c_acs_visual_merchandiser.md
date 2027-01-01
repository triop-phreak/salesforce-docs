---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a1017407d0f5b7d961a435f2e0ad65419971a137fabf0b7c0dce1646b67e561
title: Visually Arrange Product Placement in Agentic Commerce Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_acs_visual_merchandiser.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_acs_visual_merchandiser.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5e8a8c1f5a7be045238c713446c57c8ddc2cca4710f62794627478a44572e48
description: The Visual Merchandiser in Agentic Commerce Search for B2C Commerce shows a live product grid for a specific query or category. Use it to pin, arrange, or hide products in a result set without writing a merchandising rule.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Visually Arrange Product Placement in Agentic Commerce Search

The Visual Merchandiser in Agentic Commerce Search for B2C Commerce shows a live product grid for a specific query or category. Use it to pin, arrange, or hide products in a result set without writing a merchandising rule.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Sitewide or recurring adjustments belong in a merchandising rule. See [Merchandising Rules in Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_merchandising_rules.htm&release=264.0.0&type=5 "Merchandising rules give you control over specific search results in Agentic Commerce Search for B2C Commerce without replacing AI-driven ranking. Apply them to express business priorities the AI model doesn't address on its own, such as contractual placements, seasonal promotions, or sitewide catalog policies.").

1. Click App Launcher, then select **Merchant Tools** | **Agentic Commerce Search** | **Merchandising Rules**.
    
    Alternatively, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Agentic Commerce Search**.
2. From the upper-right dropdown menu, select **Rules**.
3. Click **Create Rule** and then select **Visual Merchandiser**.
4. Specify the query or category that you want to configure. The product grid loads with the result set.
5. Visually adjust the products in the grid. To apply an action to multiple products at one time, select each product you want to include and then select the action.
6. To reorder a product, drag it to a new position.
7. To pin a product to a fixed position, select the product and click **Pin**.
    
    A pinned product stays in place even when catalog data, inventory levels, or AI ranking signals change. For example, pin a product for a promotion or a featured item tied to a campaign.
8. To hide a product from results, select the product and click **Hide**.
9. To add a product that doesn't currently appear in the result set, or to restore hidden products, enter the name or product ID under **Add Products**.
10. To review and restore hidden products, click **Hidden** under **Manage Products**. Select a product and click **Unhide** to return it to the grid. Reposition it in the grid as needed.
11. Click **Save Rule**.
    
    A search arrangement takes effect immediately.

Visual Merchandiser changes appear in the Rules Dashboard under the **Visual Merchandising** filter. When you create a rule for the same query or category, check that its priority and actions don't conflict with your Visual Merchandiser arrangement. See [Merchandising Rules in Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_merchandising_rules.htm&release=264.0.0&type=5 "Merchandising rules give you control over specific search results in Agentic Commerce Search for B2C Commerce without replacing AI-driven ranking. Apply them to express business priorities the AI model doesn't address on its own, such as contractual placements, seasonal promotions, or sitewide catalog policies.").