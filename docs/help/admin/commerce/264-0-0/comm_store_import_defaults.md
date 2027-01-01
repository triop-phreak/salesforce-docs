---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8418b40c12767b1e42bb0e4900691279ca32fdf2b540d26de795e04c9352d329
title: Default Import Records for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_store_import_defaults.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_store_import_defaults.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db10957f3f1976c7e43492e2ac2d40de61407ee3d097c2a2b50052c38e43deb2
description: When you create a store, several required records are created by default. The only default record that you can delete is the category.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Default Import Records for a B2B Store

When you create a store, several required records are created by default. The only default record that you can delete is the category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- Catalog—Each store has a default catalog named after the store. For example, if your store is named MyStore, your default catalog is MyStore Catalog. The default catalog includes one default category, Products. When you import data, you can select which catalog and category to assign to a product.
- Buyer group—Each store has a default buyer group, which is a collection of accounts that have common access to specific entitlements. You can’t use import to assign products to a buyer group.
- Entitlement policy—Each store has a default entitlement policy, which defines the products and product-related information that shoppers can see based on their buyer group membership. B2B stores can have multiple entitlement policies in addition to the default. When you import data, you can assign products to entitlement policies.
- Store price book—Each store has a default price book and a default strikethrough price book named after the store. For example, if your store is named MyStore, your default price book is MyStore Price Book. The default strikethrough price book is MyStore Strikethrough Price Book. When you import data, you can select the price books to assign to the products.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
    
    Note Each Salesforce org has a global standard price book that contains all your products. The standard price book isn’t associated with a specific store. It applies across all your stores. A product must be listed in your standard price book before it can be listed in any other price book. When you import data, specify two prices for each product—one for your store’s price book, and one for your store’s strikethrough price book. The import process updates the associated price books and uses the first price specified in the row to update the standard price book. For example, if the first column in the row specifies a price for the store’s strikethrough price book, that price is used to update the standard price book.
- CMS workspace—When you create a store, the creation process creates a CMS workspace for the store and a public channel to the workspace. You must use this workspace when importing to the store. You can't specify that the import process use a different workspace. To use content in the store from another workspace, assign the store's public channel to that workspace. The content from all workspaces assigned to the store's public channel is available to the store. The default language for the CMS workspace is set to the default language of the org. If Translation Workbench is enabled and there are supported languages configured for Translation Workbench, the default language of the CMS is set to the first supported language. You can add other languages to the CMS workspace, but you can’t change the default language after the workspace is created.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
    
    Note Before you activate your store, we recommend that you use the Digital Experiences app to change the domain for the public channel associated with the store's CMS workspace. Make the domain match the domain that you configure for your store. For instructions on configuring a custom domain for your store, see [Configure a Custom Domain and CDN](https://help.salesforce.com/s/articleView?id=commerce.comm_configure_cdn_and_custom_domains.htm&release=264.0.0&type=5 "For B2B stores created with the LWR template, if you prefer a branded URL or a URL without my.site.com, connect your store to a domain. Connecting the store to a domain automatically enables the Salesforce content delivery network (CDN) partner. You can use a single custom domain for multiple Commerce stores. A Salesforce admin typically configures the custom domain."). For instructions on using the Digital Experiences app to configure the domain for a CMS public channel, see [Configure Salessforce CDN for Digital Experiences in Salesforce CMS.](https://help.salesforce.com/s/articleView?id=xcloud.cms_channel_enable_cdn.htm&type=5&language=en_US)

#### See Also

- [Import and Export Commerce Data](https://help.salesforce.com/s/articleView?id=commerce.comm_data_import.htm&release=264.0.0&type=5 "Import data, including products, product variations, and images, by uploading a CSV file. Perform other tasks while the import runs asynchronously. You can import up to 10,000 products with nine images each per session, though import times may increase with more images. We recommend using the CSV file import process, but for large imports, use Data Loader. You can also export data for up to 300,000 products to a CSV file.")