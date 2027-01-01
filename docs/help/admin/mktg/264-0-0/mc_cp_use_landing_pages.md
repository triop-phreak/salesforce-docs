---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97aaf4aa2ed3b667a81d8b22a2174f30673113aeae527c9a2322d46c907514ba
title: Create Landing Pages with CloudPages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_cp_use_landing_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_cp_use_landing_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ef8802a4d92e3bbe4d3d84ecdb6c0d0d5282906dd9aa60297ada1166a61fa3a
description: A landing page is a key part of many marketing campaigns. In CloudPages, a landing page is also a building block of a microsite. Use pages to build awareness, collect prospect data, and promote events or encourage downloads.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create Landing Pages with CloudPages

A landing page is a key part of many marketing campaigns. In CloudPages, a landing page is also a building block of a microsite. Use pages to build awareness, collect prospect data, and promote events or encourage downloads.

If you have one or more private domains assigned to your account, you can also create pages at the root level or create pages for error handling, such as for 404, 500, or 503 errors. You can have one of each of these page types per ‌private domain.

Before you begin, make sure that you have access to [CloudPages](https://help.salesforce.com/s/articleView?id=mktg.mc_cp_cloud_pages_permissions.htm&language=en_US) and [Content Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_content_builder_permissions.htm&language=en_US).

## Create a Landing Page

1. In CloudPages, create a landing page.
    1. Create a folder, and then click **Create**.
    2. Open the folder, and then click **Add Content** | **Landing Page**.
2. In the Landing Page window, if the private domains feature is enabled, define the URL settings.
3. Save the landing page and then select a layout.
4. In the editor, drag blocks onto the canvas, and configure them in the Content and Block Settings panes. Your changes are autosaved.
5. To add customized content, add Smart Capture or Code Resource blocks to your landing page.
6. Publish your page now or schedule a later publishing date.

## Create a Root-Level Landing Page

1. Select and open a CloudPages folder, and then add a new landing page.
2. In the Landing Page window **URL** dropdown, select a private domain and leave the site key field blank.
3. Click **Next** and save the landing page.
4. Select a layout.
5. In the editor, add content to the page as needed.
6. Publish your page now or schedule a later publishing date. When published, the page URL will be at the root domain.

## Create a Custom Page for Error Handling

1. Select and open a CloudPages folder, and then add a new landing page.
2. In the Landing Page window **URL** dropdown, select a private domain.
3. Under **Advanced**, select the Error Content for 403, 404, or 500 errors.
4. Click **Next** and save the landing page.
5. Select a layout.
6. In the editor, add content to the error page as needed.
7. Publish your page now or schedule a later publishing date.