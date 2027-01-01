---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dee52406f6db875682250b8bebb61c966223abd4fa917db8254aa2f662cf85ae
title: Create a CMS Workspace to Import Images to a Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_create_cms_workspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_create_cms_workspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31d95ea45af07f202d96a439a86b1b571b96a6c6100d90a20737475de0004cef
description: When you use a CSV file to import images, you must specify a CMS workspace where the imported images are linked. If you don’t have a CMS workspace, create one before you begin the import process.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create a CMS Workspace to Import Images to a Commerce Store

When you use a CSV file to import images, you must specify a CMS workspace where the imported images are linked. If you don’t have a CMS workspace, create one before you begin the import process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note

The default language for the CMS workspace is set to the default language of the org. If Translation Workbench is enabled and there are supported languages configured for Translation Workbench, the default language of the CMS is set to the first supported language. You can add other languages to the CMS workspace, but you can’t change the default language after the workspace is created.

1. From the App Launcher, select **CMS Workspaces**.
2. Click **Add Workspace**.
3. Enter a name and description for your workspace, and click **Next**.
4. (Optional) Add a channel to a store by selecting it from the list, and click **Next**.
    
    To use images from the CMS in a store, there must be a channel from the CMS workspace to the store. You can go back later and add channels to stores.
5. Select contributors from the list, and click **Next**.
    
    We recommend adding the Commerce Admin and Merchandiser users as contributors.
6. Select a role for each user type, and click **Next**.
7. Select a language for your translated content and move it from the Available list to the Selected list.
8. Select a default language, and click **Next**.
9. Click **Done**.

#### See Also

- [Add Your External Image Host as a Trusted Site](https://help.salesforce.com/s/articleView?id=commerce.comm_add_host_for_images_as_trusted_site.htm&release=264.0.0&type=5 "So that your B2B stores can access your product images, add the external host where those images are stored as a Trusted URL.")
- [Image Import for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_import_images.htm&release=264.0.0&type=5 "Product images and attachments that customers see when visiting your store are typically linked to a Salesforce CMS workspace. Usually the images are stored on a host external to Salesforce. You can configure the external host as a trusted site for your org. If you don’t have a CMS workspace, create one before beginning the import.")