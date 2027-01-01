---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04c58ff7cc3d35296257833531fc38c07c1b88d43c880a095a93430f833a0c5b
title: Organize Page Designer Pages in Folders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_page_designer_folders.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_page_designer_folders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 428c4d66cc6e0b706800aceb9ced424714b5357ea88a1179128b3c2878c1324b
description: Assign B2C Commerce Page Designer pages to one or more content library folders.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Organize Page Designer Pages in Folders

Assign B2C Commerce Page Designer pages to one or more content library folders.

If you don’t have a folder yet, create one. In Business Manager, click **App Launcher** ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Libraries**. See [Create a Library Folder in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_library_folder.htm&language=en_US&type=5).

Folders organize pages in a content library so that shoppers and merchandisers can find them. A page can belong to more than one folder. [Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. Assign one or more Page Designer pages to a folder.
    
    To assign several pages to a folder, upload the assignments in bulk. See [Bulk Upload Pages to Folders](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/PageDesigner_BulkUploadPagestoFolders.pdf).
    
    1. In Business Manager, click **App Launcher** ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Pages**.
    2. On the Page Designer page that you want to assign to a folder, select **Assign to Folder**.
        
        ![Assign to Folder option for a Page Designer page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_assign_folder.png)
    3. In the Library Folder Assignment wizard, assign the Page Designer page to one or more folders, and select **Next**.
    4. On the step where you specify the default folder assignment, select the default folder, and select **Next**.
        
        If you assign the page to multiple folders, select one folder as the default. Depending on how you configured your folders, B2C Commerce can use the default folder for store navigation, such as breadcrumbs or the folder shown to shoppers in search results.
    5. Check that the folder assignments are correct.
    6. Save your changes.
2. To assign folders to several pages, select the pages, and then click **Manage Folders**.
    
    Selecting pages replaces the quick filters with **Manage Folders** and **Delete**. Search for a folder, and then select or clear it. **Assigned to all** lists folders on every selected page. **Assigned to some** lists folders on only some of the selected pages. **Not assigned** lists folders on none of the selected pages. **Manage Folders** does not assign a default folder. To select the default folder, use **Assign to Folder**.

Configure SEO URLs for Page Designer pages in content folders. See [Create Catalog and Content URLs](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_catalog_content_urls.htm&release=264.0.0&type=5 "Configure how your B2C Commerce SEO URLs are created for category URLs, category search refinement URLs, and product URLs.").

#### See Also

- [Export Elements for Bulk Localization for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages_for_devs_exp.htm&release=264.0.0&type=5 "To speed up the localization process, export the localizable elements of one or more B2C Commerce Page Designer pages with custom jobs.")