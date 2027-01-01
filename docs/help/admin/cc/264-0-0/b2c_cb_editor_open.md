---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f67af3bf8498d9dbb01183081f9f21fdcc1a1d818b349df49e83139eb82327c3
title: Open a Content Block in the Content Block Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cb_editor_open.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cb_editor_open.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32d2560ddcf1c8afbcb0e296ad791b4fe55595fe6bac54f86664cec404452baa
description: Change a B2C Commerce content block from the Content Blocks list. A save applies everywhere you use the content block.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Open a Content Block in the Content Block Editor

Change a B2C Commerce content block from the Content Blocks list. A save applies everywhere you use the content block.

To edit content blocks, your role includes the Manage\_All\_Libraries functional permission in the organization context, or Manage\_Site\_Library in the context of the site.

Turn on **Enable Content Block Editor** if it's off. The feature switch is off by default.

Open the content block on the canvas when you want to change it without opening a page. Review where you use the content block before you change one that appears in more than one place. See [View Content Block Usage and References in Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_view_usage.htm&release=264.0.0&type=5 "See all the pages and B2C Commerce storefront regions where a content block is currently used. Reviewing usage helps you understand the impact of changes before editing or deleting a content block.").

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Content Blocks**.
2. Click the content block name.
    
    **Back** returns to the Content Blocks list. **Component Structure** shows the components inside the content block.
3. Make your changes, and then click **Save**.

The save applies to every page and storefront region that uses the content block.

#### See Also

- [Set Feature Switches in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_feature_switches.htm&release=264.0.0&type=5 "Salesforce B2C Commerce keeps certain new features turned off by default, to prevent disruption to your existing sites. Use feature switches, sometimes called feature toggles, to turn on new features only when your site is ready.")