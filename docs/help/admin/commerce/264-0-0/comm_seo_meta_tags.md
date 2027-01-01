---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c0e3d3575cf9c2f8221040971d839af5ddfa24f1aaf570a9576e7b7469cd166
title: Configure Meta Tags to Commerce Store Pages for SEO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_seo_meta_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_seo_meta_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d4b06128cedb3583b29cae965a488004c8a5a32772c159b61f9ae99fbe992d0
description: To improve your products’ search engine visibility, add meta tags that describe the product. You can add product titles and descriptions individually or generate meta tags for multiple products at once using Einstein generative AI.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure Meta Tags to Commerce Store Pages for SEO

To improve your products’ search engine visibility, add meta tags that describe the product. You can add product titles and descriptions individually or generate meta tags for multiple products at once using Einstein generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Structured data isn’t supported in B2B Commerce Aura stores.

1. Generate title tag and meta description fields for multiple products at once using Einstein generative AI. For instructions, see [Enhance Product Fields with Einstein](https://help.salesforce.com/s/articleView?id=commerce.comm_products_descriptions.htm&type=5&language=en_US).
    1. From the Draft Product Text with Einstein page, select the Title Tag or Meta Description field.
    2. Enter an instruction like “Write a short title to display in the Search Engine for these products” or “Write a short description to display in the Search Engine for these products.”
2. To view and manage a product’s or category’s page meta tags, open the product or category record and go to the SEO tab.
    
    ![SEO tab on a product record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_product_seo_tab.png)
3. To manually add, edit, or delete page meta tags, use the Page Meta Tags table.
4. To add additional page meta tags to your store, use Experience Builder.
    1. In Experience Builder, open the page that you want to edit.
    2. Click the Page Properties icon ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/gear.png).
        
        ![Page Properties panel in Experience Builder with the SEO section highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/seo_title_and_desc.png)
    3. Enter a title. On Product pages, use the Product Name field or a custom field. On Category pages, use the Name field or a custom field. Use expressions to populate the head tag with values from the record. For example, show a record’s object, title, and meta description with `{!Record._Object}:{!Record._Title}:{!Record._Description}`, or a field with `{!Record.Field}`.
        
        For `{!Record._Title}` and `{!Record._Description}`, the `ObjectMetadataTag` records is looked up first. If they don’t exist, the object’s `Name` and `Description` fields, which could be either `Product2` or `ProductCategory`, are then looked up.
    4. Enter a description.
    5. To use other meta tags, click **Edit Head Tags**, enter a meta tag, and save your changes. For example, the Robots meta tag `<meta name="robots" content="noindex">` tells crawlers not to index a page so it won’t show up in search results.
        
        ![Robots meta tag being added to a page in Experience Builder from the Edit Head Tags prompt.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/seo_edit_head_tags.png)
    6. Save your changes.

#### See Also

- [SEO Page Properties](https://help.salesforce.com/articleView?id=networks_seo_tags.htm&language=en_US)
- [SEO Guidelines for Commerce Page Meta Tags](https://help.salesforce.com/s/articleView?id=commerce.comm_seo_meta_tag_guidelines.htm&release=264.0.0&type=5 "To increase the SEO value of your store, add meta tags to Product, Category, and other pages.")