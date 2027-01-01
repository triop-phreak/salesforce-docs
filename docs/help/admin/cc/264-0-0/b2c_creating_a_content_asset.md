---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9014576bba138edb493bcdbadc2f77e8c9bc5397caf53d8efa65bd75e743fce
title: Create a Content Asset in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_a_content_asset.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_content_asset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 963e883b7dd292d461217d249a804e8e95a7dcde3933d70d33079abcefa1e70f
description: Create content assets that include text, images, and links via URLs. You can also import content assets from external sources. See Content Asset Types.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Content Asset in B2C Commerce

Create content assets that include text, images, and links via URLs. You can also import content assets from external sources. See Content Asset Types.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Content Assets** | **New**.
    
    If you see unavailable fields, you have read-only permission. You can browse libraries, search for content assets, and read content asset data. But you can't modify data in these modules. If you have mixed permission to access one module (via different roles), the higher-level access is granted. See your administrator if you require write access.
    
    Libraries, library folders, and content assets are organized in a hierarchy. The hierarchy prescribes that roles with Read or Write access for libraries, library folders, and content assets require the same access level.
2. On the New Content Asset page, enter information about your content asset.
    
    View your content asset in the source or HTML editor.
3. Enter the content in the source editor in HTML format or use the HTML editor.
    
    Here’s an example of the 404-banner content asset:
    
    We’re Sorry...<br /> We seem to have misplaced this page result in an unfortunate error: (Page or File Not Found: 404 error), Feel free to use the search to assist you in finding what you were looking for.
    
    When you insert an image into HTML text, the editor uses the width/height attribute of the image tag, for example:
    
    `<p><img alt=" src="https://help.salesforce.com/s/testimage%20100x100.jpg?$staticlink$" style="width: 100px; height: 100px;" /></p>`
    
    When creating a "page" URL, enter the product SKU, category ID of a category in the storefront catalog, or content asset ID of an asset in the site library respectively. The system automatically generates the appropriate URL.
    
    For keyword search URLs, when you enter a search phrase such as Denim Shirts, the editor inserts a link such as the following into the HTML: `<a href="https://help.salesforce.com/s/$url('Search-Show','q','Denim Shirts')$">Denim Shirts</a>`
4. To assign the content asset to one or more folders, click the **Folders** tab.
    
    The folders that appear are already assigned to the content asset.
5. To assign the content asset to other folders, click **New**.
6. To preview the content asset in the storefront, click the preview icon.
7. Click the **Page Meta Tag Rules** tab if you want to create or manage page meta tags.

#### See Also

- [Manage Content Assets in B2C Commerce (Video)](https://salesforce.vidyard.com/watch/21E2Y7FBRiApERL9GmcaAm)