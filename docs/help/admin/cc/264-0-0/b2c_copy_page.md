---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2628b6984feb2ae500d7056cb4e7852b788c2a0076499e880c16e7bddc24dbbc
title: Copy a Page Designer Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_copy_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_copy_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47f1de4c2f6303d11a15b0188fdb2d46d54753edfc5c2191f10c7f74a27af776
description: Copy a B2C Commerce Page Designer page to reuse its settings and content. The copy has a different page ID.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Copy a Page Designer Page

Copy a B2C Commerce Page Designer page to reuse its settings and content. The copy has a different page ID.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

To create and manage pages using the Page Designer visual editor, a user's role includes functional permission Manage\_All\_Libraries in the organization context or Manage\_Site\_Library in the context of the site for which they’re creating pages.

1. From the visual editor, click the dropdown menu next to the page you want to copy.
2. Select **Duplicate**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)
    
    Important The name of the copied page is the name of the original page with a ten-character timestamp added to the end. A page name can’t exceed 100 characters. If the timestamp makes the copied page name longer than 100 characters, the name of the original page is truncated to make room for the timestamp.
    
    The new copy of the page appears in the list of pages, directly after the original page.
3. To edit the copied page, click the notification message that appears at the top of the screen when the page is duplicated.
    
    Alternatively, select **Edit** from the dropdown menu next to the page name.
4. To update page settings such as description or ID, click the Page Settings icon. ![Icon that opens Page Settings window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_page_settings_icon.png)

#### See Also

- [Create a Page Using Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_create_page.htm&release=264.0.0&type=5 "Create a B2C Commerce Page Designer page in the visual editor, add and configure components, and publish it to your storefront. A page creation wizard walks you through the initial setup. These steps apply to all storefronts, including Storefront Next and SFRA.")
- [Delete a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_delete_pd_page.htm&release=264.0.0&type=5 "Delete one or more B2C Commerce Page Designer pages that you no longer need.")
- [Copy Page Designer Components](https://help.salesforce.com/s/articleView?id=cc.b2c_page_designer_copy_components.htm&release=264.0.0&type=5 "Copy a component in the visual editor and paste it into any region or component that accepts it, so your B2C Commerce Page Designer pages stay consistent across your site. The list of copied components holds up to 10 components at a time.")