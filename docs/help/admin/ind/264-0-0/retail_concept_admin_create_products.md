---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c10cc4fa83ee15ab4173b0bc7e7c692a92e6665488ee6f3ffbc81b3c3c5262e
title: Create Products for Base Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_admin_create_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_create_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a537c34f3060a976c794898175de80d8712bac5ec5ccb7ec55ba3dbdf924180d
description: Define and configure product records in the Consumer Goods Cloud Base Model. Defining basic product attributes is necessary for retail execution, sales planning, and analytical insights across the platform. You can either create one product at a time in the application or import high-volume product information using Data Loader.
products:
  - Consumer Goods
release: "264"
---
# Create Products for Base Model

Define and configure product records in the Consumer Goods Cloud Base Model. Defining basic product attributes is necessary for retail execution, sales planning, and analytical insights across the platform. You can either create one product at a time in the application or import high-volume product information using Data Loader.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> and Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Review the following considerations for products:

- To view and create products, you need the Read and Create permissions on Products.
- Products need a standard active price before you can add them to a price book.

1. From the App Launcher, find and select **Products**.
2. Click **New**.
3. Give the product name, code, and description.
    
    Ensure to enter a either name, description, or a product code to enable your field reps to search a product by scanning its barcode.
4. Select **Active**.
5. Save your changes.

- **[Upload Images for Products](https://help.salesforce.com/s/articleView?id=ind.cg_retail_admin_concept_upload_product_images_base.htm&release=264.0.0&type=5)**  
    Add product images that appear on inventory checks and orders in Retail Execution within the Salesforce mobile app by using the Lightning-avatar component.

#### See Also

- [Product2](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_product2.htm)