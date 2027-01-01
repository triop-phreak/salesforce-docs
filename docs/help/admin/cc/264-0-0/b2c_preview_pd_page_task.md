---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11ed1a3516cdacc2fbecae15e81c031d14e9e64d8e315d3abbf01d460f40e234
title: Preview Page Designer Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_preview_pd_page_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_preview_pd_page_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a9afa731a6f84ea320f09dcddd7263b9c353ff8cc007c7420a375fa58894b85
description: Preview a B2C Commerce Page Designer page as specific customers see it, on certain dates, or when they arrive from a URL with a particular source code. You can also preview the page on different devices, at custom pixel dimensions, and in portrait or landscape orientation.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Preview Page Designer Pages

Preview a B2C Commerce Page Designer page as specific customers see it, on certain dates, or when they arrive from a URL with a particular source code. You can also preview the page on different devices, at custom pixel dimensions, and in portrait or landscape orientation.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You can’t preview Page Designer pages on production environments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note For information about the prerequisites and steps for previewing your Storefront Next store, see [Preview Your Storefront in Business Manager with Shopper Context](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-storefront-preview.html).

1. To see how the page looks for specific customers on certain dates, and how the page looks when a customer gets to the page using a URL that specifies a particular source code, open a page in Edit view and click the Preview Settings icon. ![Preview Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_preview_icon.png)
2. Select values in **As Customer Groups**, **On Date**, and **Using Source Code**.
    
    To clear the settings, click **Reset**. For headless storefronts, the dialog also includes **Qualifiers**.
3. For dynamic pages, select a value for the dynamic attribute.
    
    Dynamic pages are typically Product List or Product Detail pages for which the content changes based on which product or category renders.
4. Click **Apply**.
    
    When preview settings are configured for a page, a small green circle appears next to the preview icon. ![Preview Settings icon with a green circle indicating active preview settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_prev_icon_active.png)
5. To see how the page looks on different devices, click the desktop, tablet, or phone icon in the viewport toolbar.![Viewport toolbar showing desktop, tablet, and phone icons, a pencil icon, width and height fields, and a rotate button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_view_ports.png)
6. (Optional) To use custom dimensions, click the pencil icon in the viewport toolbar, and enter the width and height in pixels in the fields.![Pencil icon for editing the preview dimensions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_dimensions.png)
    
    Custom dimensions that exceed your screen’s pixel dimensions can prevent the preview width and height from scaling correctly. Custom dimensions can also prevent you from positioning components correctly on the page. To automatically calculate the pixel values, click the pencil icon again.
7. (Optional) To switch between portrait and landscape, click the rotate icon. ![Rotate icon with arrows indicating a change in orientation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_rotate_icon.png)
8. To exit preview, click **Back to Edit View**.

#### See Also

- [Create a Page Using Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_create_page.htm&release=264.0.0&type=5 "Create a B2C Commerce Page Designer page in the visual editor, add and configure components, and publish it to your storefront. A page creation wizard walks you through the initial setup. These steps apply to all storefronts, including Storefront Next and SFRA.")
- [Set Page Visibility and Targeting for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_create_visibility_rules.htm&release=264.0.0&type=5 "Control when and to whom a B2C Commerce Page Designer page is visible. Make the page visible only to certain customers or only during certain dates and times, or target the page for a campaign or promotion. Build customer groups to include, or exclude, specific regions or locales.")
- [Set Component Visibility and Targeting](https://help.salesforce.com/s/articleView?id=cc.b2c_create_visibility_rules_components.htm&release=264.0.0&type=5 "Control which components appear on a B2C Commerce storefront. Show components only to specific customer groups, during certain times, or for specific locales, or target a component for a campaign or promotion.")
- [Generate and Share a Storefront Preview Link in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_share_preview_link_task.htm&release=264.0.0&type=5 "Configure preview settings, generate a preview link, and share it with stakeholders so they can see your Composable Storefront as it appears under those settings.")