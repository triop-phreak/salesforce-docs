---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63a13b6798ac391ed550994626b082f180b191385c501e5f821ff55ff8e099fd
title: Generate and Share a Storefront Preview Link in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_share_preview_link_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_share_preview_link_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29f9274c17f2578d3bd93189490ba41b91e10ec17706f60a07368b1add988679
description: Configure preview settings, generate a preview link, and share it with stakeholders so they can see your Composable Storefront as it appears under those settings.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Generate and Share a Storefront Preview Link in B2C Commerce

Configure preview settings, generate a preview link, and share it with stakeholders so they can see your Composable Storefront as it appears under those settings.

Before you share a preview link, make sure that:

- Your storefront is built on Storefront Next or Composable Storefront (PWA Kit).
- The Shopper Context API is enabled for your site.
- The Share Preview link feature switch is turned on in **Administration** | **Feature Switches**.
- You’re working in a sandbox, development, or staging instance. Preview link sharing doesn’t work in production. For details, see [Important Notes and Limitations for Share Preview Links](https://help.salesforce.com/s/articleView?id=cc.b2c_share_preview_link_limitations.htm&release=264.0.0&type=5 "Before you share a storefront preview link, learn how link expiration, browser sessions, environments, and supported storefronts affect the preview.").
- The share preview feature flag is enabled in your storefront code. The flag is enabled by default. In PWA Kit, set `app.sharePreview.enabled` in config/default.js. In Storefront Next, set `features.sharePreview.enabled` in config.server.ts. To disable the feature without waiting for a code fix, set the flag to `false` and redeploy your storefront.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

For more information about what you can preview, see [Share a Preview Link of Your Storefront](https://help.salesforce.com/s/articleView?id=cc.b2c_share_preview_link.htm&release=264.0.0&type=5 "Share a preview of your storefront with stakeholders before your changes go live. Generate a link that shows the storefront for a specific date, customer group, or source code. Stakeholders can open it in any browser without a Business Manager login.").

1. Configure the site preview settings for a page. See [Preview Your Storefront with Shopper Context in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_storefront_preview_task.htm&release=264.0.0&type=5 "Preview your storefront in Business Manager to verify how it looks based on shopper context, including customer groups, date and time, source code triggers, and custom qualifiers. Test changes to products, pricing, and marketing strategies in a staging environment before you deploy to production.").
2. In the Page Designer toolbar, click **Share Preview**.
    
    A popover appears with the generated preview link.
    
    ![Set the expiration date and copy the preview link](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_preview_share.png)
3. Set the link expiration time.
    
    The expiration time controls how long the link remains valid. The default is one week.
4. Click **Copy Link**.
    
    The link looks like this example:
    
    ```
    https://your-storefront.com/?previewContext=eyJhbGciOiJIUzI1NiJ9...
    ```
5. Share the link with stakeholders by email, Slack, or another messaging tool.
6. Ask stakeholders to open the link in their browser.
    
    The storefront applies the preview context automatically. Stakeholders don’t need to log in or take any other steps. After the storefront applies the preview, it removes the `previewContext` parameter from the URL. Stakeholders can then browse the storefront and see products, pricing, promotions, and content as configured in your preview settings.

The preview stays active for the duration that you set when you generated the link. After the link expires, the storefront automatically clears the preview context from the session and returns to its normal state on the next page load. See [Link Expiration and Browser Sessions](https://help.salesforce.com/s/articleView?id=cc.b2c_share_preview_link_limitations.htm&release=264.0.0&type=5).

#### See Also

- [Share a Preview Link of Your Storefront in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_share_preview_link.htm&release=264.0.0&type=5 "Share a preview of your storefront with stakeholders before your changes go live. Generate a link that shows the storefront for a specific date, customer group, or source code. Stakeholders can open it in any browser without a Business Manager login.")
- [Important Notes and Limitations for Share Preview Links in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_share_preview_link_limitations.htm&release=264.0.0&type=5 "Before you share a storefront preview link, learn how link expiration, browser sessions, environments, and supported storefronts affect the preview.")