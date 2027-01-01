---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 138d2842d9af5e5a60cf5bbd430f6c36eb895ab4c80d02e914f3873bf5583e09
title: Create a Library Folder in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_a_library_folder.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_library_folder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a76add583acb69488f400dac131682b8fb15369e767067f39b36aad9c0bf09c6
description: Use Business Manager to define or edit a hierarchical folder structure for your content assets.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Library Folder in B2C Commerce

Use Business Manager to define or edit a hierarchical folder structure for your content assets.

The Library folder page shows the subfolders that exist in your site library, which can be either a private or a shared library.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Create pages that include a sorted list of content assets from a library folder. In this case, use a sorted list of assets from _ViewContentList-List,_ which you can get on the Library Folders page. This sorted list is also useful when you create a content area in a project.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Libraries**. Click a library link.
    
    If you see unavailable fields, you have read-only permission. Browse libraries, search for content assets, and read content asset data. But you can't modify data in these modules. If you have mixed permission to access one module (via different roles), the higher-level access is granted. See your administrator if you require write access.
    
    Libraries, library folders, and content assets are organized in a hierarchy. The hierarchy prescribes that roles with Read or Write access for libraries, library folders, and content assets require the same access level.
2. On the Library Folders page, click **New** or a library folder **Edit** link.
3. On the General tab, enter or edit the information and click **Apply**.
    
    The custom CSS file loads for all content assets in the library folder (or its subfolders) when the content assets are returned as part of a content search.
4. On the Content Attribute Groups tab, define content attributes for all assets bound to a library folder.
    
    Use this feature, for example, to exclude some content assets from use by some sites. See Creating Custom Object Types.
5. On the Search Refinements tab, specify any search refinements.
6. On the Page Meta Tag Rules tab, create and manage page meta tags.
7. Click **Back to List** to return to the Library Folders page.
8. To create subfolders:
    
    1. Click the **ID** link of the folder where you want to create a subfolder.
    2. Click **New** under the Library Folders section:
    3. On the New Library Folder page, specify the new folder definition and click **Apply**.
    4. On the Library Folder page, click **<<Back to List** to view the parent folder page with the new subfolder listed.
    
    All folders can contain content assets. You can organize content assets in more than one folder or subfolder.