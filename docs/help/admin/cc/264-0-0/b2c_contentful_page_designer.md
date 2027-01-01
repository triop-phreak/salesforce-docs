---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78f22cabf62bfb66041e4ef97ae45972ccbcdeea3c5ac3a3784853effa50824f
title: Add Contentful Components in Page Designer in Business Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_contentful_page_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_contentful_page_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 981ccf3bce82042bd43dfb18c8519429739e413bd8c4722ded838042d7065121
description: The Contentful Integration Commerce app adds Page Designer components that you insert in your Storefront Next pages to add content, images, and videos.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Add Contentful Components in Page Designer in Business Manager

The Contentful Integration Commerce app adds Page Designer components that you insert in your Storefront Next pages to add content, images, and videos.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Content** | **Pages**.
2. Open an existing page or create a page, click **+** to open the Component panel, and under **Content**, drag a component whose name starts with “Contentful”, such as Contentful Content, Contentful Image, or Contentful Video.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note The Contentful Content component shows the content in the dropdown that you add to the page. Only content that the developer mapped to Storefront Next React components renders. Unmapped content is blank. Developers map components by following the instructions in [Configure Contentful Model Mappings](https://github.com/SalesforceCommerceCloud/commerce-app-contentful/blob/release/docs/model-mappings.md#configure-contentful-model-mappings) in the GitHub repository.
    
    This image shows a Contentful Content component on the Homepage and its properties pane on the right.
    
    ![Contentful Content component on the Homepage with its properties pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_contentful_page_designer.png)

#### See Also

- [_Contentful Help Center_](https://www.contentful.com/help/)
- [_Storefront Next Guide_: Page Designer Content Management for Merchants](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-page-designer-customize-sf.html)