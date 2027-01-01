---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c7a62dd1621c823181fcda30ae7a7a2027b6cabed63c507b7f3af8255546043
title: Set Page Visibility and Targeting for a Page Designer Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_visibility_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_visibility_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c99c372d46474aa71ef163076a4cdf05a1a305da7d7b006af91fdc86298f42ae
description: Control when and to whom a B2C Commerce Page Designer page is visible. Make the page visible only to certain customers or only during certain dates and times, or target the page for a campaign or promotion. Build customer groups to include, or exclude, specific regions or locales.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Page Visibility and Targeting for a Page Designer Page

Control when and to whom a B2C Commerce Page Designer page is visible. Make the page visible only to certain customers or only during certain dates and times, or target the page for a campaign or promotion. Build customer groups to include, or exclude, specific regions or locales.

See [Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

If you target the page for a campaign or promotion, any visibility rules you configured for the page based on customer group or schedule are overridden. If the campaign or promotion you assign to the page includes visibility rules based on customer group or schedule, those rules are used for the page. In that case, the campaign or promotion you assign determines the customer group and schedule, if any.

1. From the visual editor, open the page.
2. Click the Page Settings icon. ![Icon that opens Page Settings window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_page_settings_icon.png)
3. Click **Targeting**.
    
    ![Page targeting settings for customer groups, target dates, campaigns, and promotions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_page_targeting_settings.png)
4. Choose how to target the page.
    - To make the page visible by customer group or schedule, select the customer group, the dates and times, or both, for which you want the page to be visible. This option isn’t available if you target the page for a campaign or promotion.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note The times correspond to the time zones of the site.
    - To target the page for a campaign or promotion, under Campaign or Promotion, click **Assign**. Click the campaign or promotion in the left pane, and then click **Assign**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note To filter the list of campaigns and promotions displayed, type text in the Search field.
5. Click **Save**.

#### See Also

- [Create Visibility Rules for Components (Video)](https://salesforce.vidyard.com/watch/RKbCtodF1YXq8gNBgGjkvV)
- [Set Component Visibility and Targeting](https://help.salesforce.com/s/articleView?id=cc.b2c_create_visibility_rules_components.htm&release=264.0.0&type=5 "Control which components appear on a B2C Commerce storefront. Show components only to specific customer groups, during certain times, or for specific locales, or target a component for a campaign or promotion.")
- [Preview Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_preview_pd_page_task.htm&release=264.0.0&type=5 "Preview a B2C Commerce Page Designer page as specific customers see it, on certain dates, or when they arrive from a URL with a particular source code. You can also preview the page on different devices, at custom pixel dimensions, and in portrait or landscape orientation.")
- [Manage Localization for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_localized_page.htm&release=264.0.0&type=5 "When you add a page in B2C Commerce Page Designer, create it in your base language, typically your default locale. Page Designer then adds a variation for each locale in the fallback hierarchy defined in Business Manager. Use the page variations to localize components for each locale as needed.")