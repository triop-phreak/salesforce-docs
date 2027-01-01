---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b72cf1367c377059cd511495e70eae6d9c281bcd15eead552fabecdb0a52c0a
title: Manage Content Assets in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_working_with_content_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_working_with_content_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d61ff445168f9569b18a643d9f77f87bf860a16cff8cd5b5c943ec62dde7938
description: Non-product content takes many forms. You can add images, HTML content, strings, text, or numeric content.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Content Assets in B2C Commerce

Non-product content takes many forms. You can add images, HTML content, strings, text, or numeric content.

Specify a custom pipeline name and start node, with the function name defining the protocol (HTTP or HTTPS) to be used. You can also include content snippets from a self-defined pipeline; choose and enforce a certain protocol or include other content assets within a content asset.

We provide a [content inventory template](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/B2CCommerceContentInventoryTemplate.xlsx) that you can use to track the content across your site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Salesforce B2C Commerce indexes the content data in the site library, whether it's a private or a shared library. If a site uses a shared library, the data in its private library doesn't appear in any search index. Indexing considers site-specific attribute values for content assets when indexing them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If you have `Manage_Site_Library` permission to edit an asset in a locale, the locale must be active for one of the sites for which you have access permission. If the locale isn't enabled, you can't edit content in that locale.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Content Assets**. Search for content assets independent of the library folder structure, create content, and delete unnecessary content.
2. On the Content page, you can create links to:
    - Static elements, such as products and categories
    - Pipeline links and includes
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note The SiteGenesis application contains sample content assets.
    - URLs
3. To filter the list of content assets, use the search box at the top of the page.
4. To add images:
    1. To import image files and .zip files into the library, select **Merchant Tools** | **site** | **Content** | **Import & Export**.
    2. Import folder structures and content through the same import module in XML file format.
5. To create content directly in the Content Assets module, click **New**.
6. On the Content page, select one or more content assets that you want to copy and click **Copy**.
    1. If you select one content asset, a field appears where you can enter the new content asset ID. Enter the ID and click **OK**.
        
        If you don't enter an ID, the system appends -1 to the ID, for example, `about-us` becomes `about-us-1`.
    2. If you select multiple content assets, they’re automatically copied and given an ID appended with -1.
7. On the Content page, select a content asset you want to delete and click **Delete**.
8. On the Content page, click a content asset ID to edit it.
9. On the Content Asset page, click **Lock** to lock the content asset for editing.
    
    The lock remains for 60 minutes. Click **Unlock** to release the lock.
10. Click **Apply** to save your changes.
11. To see where the content asset is used, click the **Usage** tab.
    
    The Usage tab shows content slots and Page Designer pages that reference this content asset. To enable usage tracking, your administrator must enable the **Enable Content Usage Data Tracker** permission.

Watch this video to see how to manage content assets in B2C Commerce.

If you can’t watch the video in full screen, open this link in a new tab: [Manage Content Assets in B2C Commerce](https://salesforce.vidyard.com/watch/21E2Y7FBRiApERL9GmcaAm).