---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d1e7352ef95060ae8d8611f723ce3ca9de184a4c41bc6968a2a5da4ff977d3a
title: Site-Specific Content in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_site_specific_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_site_specific_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa5bb31fb7f660a85724b5a66c243e3627c3f20f36faf5de1174f5883c95f506
description: When you use shared library content across your organization, you can, when necessary, keep some of your content assets site-specific.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Site-Specific Content in B2C Commerce

When you use shared library content across your organization, you can, when necessary, keep some of your content assets site-specific.

For example, you can have certain brand-related data, such as sizing, only appear on sites related to that brand.

Set a content asset to `Offline`, `Not Searchable`, and `Not included in the sitemap` for the `default` site. Then set the asset to `Online,` `Searchable,` and `Included in the sitemap`, for specific sites. See Site-Specific Product Attributes.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Content Assets**.
2. On the Content page, locate the content and lock it for editing (if necessary).
3. On the Content Asset page, select **Default** for the site.
4. Using the Default setting, set the attributes to Online = **No**, Searchable = **No**, and in the Sitemap Attributes section, Included = **NONE.**
5. Click **Apply**.
6. Click the **Edit Site Specific** button.
    
    If you don't see this button, you don't have access to multiple sites. Check with your Salesforce admin.
7. On the Site-Specific window, for each of these same attributes, deselect **Use Default**.
8. Select the site (at the top of the window) where you want this asset to appear.
9. Set the attributes to Online = **Yes**, Searchable = **Yes**, and in the Sitemap Attributes section, Included = **1 (YES)**.
10. Click **Apply**.
11. Repeat this process for other sites using this content.
12. On the Content Asset page, click **All Site Values** to see the settings for each site.

#### See Also

- [Manage Content Assets in B2C Commerce (Video)](https://salesforce.vidyard.com/watch/21E2Y7FBRiApERL9GmcaAm)