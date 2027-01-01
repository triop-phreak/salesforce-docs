---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12c87b40a5edcdbc04aabb46f9e89ebaa9adad9445b183a1fb9e10a970f5ee26
title: Preview Your Storefront with Shopper Context in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_storefront_preview_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_storefront_preview_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 808201da728bfa4f7824d1467e117b59cc223da48977f1c70cbd0cef09691cf5
description: Preview your storefront in Business Manager to verify how it looks based on shopper context, including customer groups, date and time, source code triggers, and custom qualifiers. Test changes to products, pricing, and marketing strategies in a staging environment before you deploy to production.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Preview Your Storefront with Shopper Context in B2C Commerce

Preview your storefront in Business Manager to verify how it looks based on shopper context, including customer groups, date and time, source code triggers, and custom qualifiers. Test changes to products, pricing, and marketing strategies in a staging environment before you deploy to production.

This feature applies to Storefront Next and Composable Storefront (PWA Kit). It isn’t available in SFRA or SiteGenesis.

Before you preview your storefront, make sure that you set up the prerequisites.

- To set up prerequisites for Storefront Next, including shopper context, see [Preview Your Storefront in Business Manager with Shopper Context](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-storefront-preview.html) in the Storefront Next guide.
- To set up prerequisites for Composable Storefront, including shopper context and the headless design, see [Preview Your Storefront in Business Manager](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/storefront-preview-bm.html) in the Composable Storefront guide.
- Your site is set up for the functionality that you want to validate. For example:
    - To apply rules for personalized pricing, products, or promotions, set up custom qualifiers and customer group IDs in Business Manager.
    - To see a personalized shopper experience, set up source code that calls the [Shopper Context endpoints](https://developer.salesforce.com/docs/commerce/commerce-api/guide/shopper-context-api.html). Storefront Preview uses context information for personalization.
    - To see specific pricing on a particular date, set up that pricing in advance. Your pricing then appears when you select that date in Storefront Preview. See [Personalized Promotions, Shipping, and Payment Methods](https://developer.salesforce.com/docs/commerce/commerce-api/guide/shopper-context-api-personalized.html).

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Keep in mind these considerations:

Data and experiences shown in Storefront Preview don’t necessarily reflect the shopper experience. Shopper personalization uses the shopper context integration in Storefront Next, which wraps the Shopper Context API.

Your storefront is deployed to a Managed Runtime environment. Previewing a local development environment isn’t supported.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To share a preview with stakeholders who don’t have Business Manager access, see [Share a Preview Link of Your Storefront](https://help.salesforce.com/s/articleView?id=cc.b2c_share_preview_link.htm&release=264.0.0&type=5 "Share a preview of your storefront with stakeholders before your changes go live. Generate a link that shows the storefront for a specific date, customer group, or source code. Stakeholders can open it in any browser without a Business Manager login.").

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), select **Merchant Tools**, select the site associated with your storefront, and then click **Preview**.
    
    The storefront page opens in a new tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note You can also preview a page in Page Designer. In **Content** | **Page Designer**, click a page and then click **Preview**.
2. To view the storefront based on various settings, click the preview button on the banner of the preview site.
3. Enter preview settings for the site. All the preview settings are optional.
    
    ![Set site preview settings for the date, customer group, and source code](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_preview_settings.png)
    
    1. To view the site for a specific customer group, select a customer group from the picklist.
    2. To see how the site looks on a specific date and time, select the effective date and time in **On Date** by using the date picker.
        
        The date and time displayed are based on your site’s time zone.
    3. To trigger the promotion or campaign assignment and price books that are assigned to a source code group, select the triggering source code from the picklist.
    4. To view the personalized prices, products, or promotions set up in Business Manager, enter custom qualifiers as key and value pairs.
        
        Make sure that custom qualifier keys are unique. You can define up to 20 custom qualifiers.
4. Click **Apply**.
    
    You can now view the storefront by using the context that you want to preview. Interact with the storefront to verify the applied context. For example, select a particular size for a product to see any available discounted price.