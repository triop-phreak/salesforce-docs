---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f32cfb7c3690d2e08a3211691d65b72b93b289f6920609c6a309992d4963c83
title: Set Up Objects for Product Catalog Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_set_up_objects_for_pcm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_up_objects_for_pcm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a80b1eac74b019f576d0e67816b96e85ebd6067ae1172676449b11f1e05daf61
description: To complete the setup of Product Catalog Management, adjust the page layout and field access on the product catalog objects.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Objects for Product Catalog Management

To complete the setup of Product Catalog Management, adjust the page layout and field access on the product catalog objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

1. Update the Attribute Definition Page Layout.
    1. From the Object Manager for **Attribute Definition**, go to **Page Layouts**.
    2. Click on Attribute Definition Layout.
    3. Drag and drop the related lists to your Attribute Definition page layout.
        
        - Related Product Attribute Definitions
        - Related Product Classifications
2. Update the Category Page Layout.
    1. From the Object Manager for **Category**, go to **Page Layouts**.
    2. Click **New** button and create a page layout.
    3. Click the name of the new category page layout you created. Add these related lists:
        
        - Product Category Qualifications
        - Product Category Disqualifications
        - Products
    4. Click **Page Layout Assignment** button and assign the new layout to System Admin and Standard User.
    5. Save your changes.
3. Update the Product Page Layout.
    1. From the Object Manager for **Product**, go to **Page Layouts**.
    2. Click on **Product Layout**.
        
        - Drag and drop these fields to your product page layout.
            - Configure During Sale
            - Based On
            - Availability Date
            - Discontinued Date
            - End Of Life Date
            - Product SKU
            - Display URL
            - Sell Only With Other Products
            - Is Assetizable
            - Product Type
            - Specification Type
        - Add these related lists to your product page layout.
            - Categories
            - Product Selling Model Option
            - Inherited Attributes
            - Overridden Inherited Attributes
            - Product Qualifications
            - Product Disqualifications
            - Child Components
            - Overridden Bundle Components
            - Overridden Product Component Attributes
            - Product Component Group
            - Overridden Product Component Groups
    3. Click on **Record Types**.
        
        - Create these Record Types: Commercial and Technical.
        - Make them available for all profiles.
        - Set Commercial as the default record type.
        - When creating a record type, use the same product layout for all record types.
4. Update the Product Classification Page Layout.
    1. From the Object Manager for **Product Classification** , go to **Page Layouts**.
    2. Click on **Product Classification Layout**.
    3. Drag and drop the Parent Product Classifiaction field.
    4. Add theses related lists to your product classification page layout
        
        - Inherited Attributes
        - Overridden Inherited Attributes