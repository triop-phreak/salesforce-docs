---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e789c07ed9d56f8bd30a6ba7b68ed05d070d69d809982fab4bbfcb475710635
title: Update the My Account Theme Layout for a Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_my_account_theme_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_my_account_theme_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 967c940f853decce6da447f7f8012bff6bcb4a1bac6c9d71cc13d82ff1375c25
description: The My Account theme layout provides persistent navigation on the left side of the page with page content appearing on the right. You can link to existing pages or create custom pages and add links to the layout’s navigation menu. When you add navigation links to the menu, they appear on all pages that use the My Account layout.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Update the My Account Theme Layout for a Commerce Store

The My Account theme layout provides persistent navigation on the left side of the page with page content appearing on the right. You can link to existing pages or create custom pages and add links to the layout’s navigation menu. When you add navigation links to the menu, they appear on all pages that use the My Account layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

B2B stores created with the LWR template, and D2C stores created as of the Winter ’23 release, already have the My Account theme layout applied to the My Profile page. For an existing store, you can keep the current layout, or you can apply the new layout to all pages that you plan to include in your customers’ My Account experience.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note My Account uses a different theme layout than other pages, for example, the Home page. Let’s say you change the Home page header and you want that change to appear on My Account pages. Make the same change to the header on a page that uses My Account Layout.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Website Design**, and then click **Experience Builder**.
3. In Experience Builder, open the D2C Commerce store.
4. Go to the My Profile page.
5. Open the page actions.
    
    ![Page Properties and Page Actions icons](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/1cb2c_my_account_theme_layout.png)
    
    - Click the Page Properties icon (see image, top arrow), and select **My Profile**.
    - Click the ellipses icon. (see image, bottom arrow).
6. Select **Override the default theme layout for this page**.
7. From the Theme Layout menu, select **My Account Layout**.
8. Save your changes.
    
    The layout is applied, and you can add standard and custom pages to the navigation menu.
    
    ![A Cart page with the My Account Layout applied](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/1cb2c_my_account_layout.png)

When your My Account experience is set up, your customers can link directly to the My Account Foundation page. For example, you can apply the My Account Layout to your cart. When customers click the cart icon, they navigate directly to My Account Foundation. The Cart navigation item is selected, and the Cart page appears on the right.

#### See Also

- [Create Custom Pages with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_create_page.htm&type=5&language=en_US)
- [Navigation Menu](https://help.salesforce.com/s/articleView?id=experience.rss_setup_nav_menu.htm&type=5&language=en_US)