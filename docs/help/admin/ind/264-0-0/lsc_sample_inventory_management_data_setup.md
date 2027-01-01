---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e61a31946f557ee5de2b1c135be42f08a762b4cf37755cbbd5efa838be170e5
title: Set Up Data for Sample Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_data_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_data_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 591a42734aafa486762d9d85b58f374fcc72d40e87935637cd5c46b12a17a705
description: Configure location types that serve as the sales representative’s inventory on hand,and define addresses for the inventory’s storage locations. To easily track product samples in the sample inventory workflow, configure production batches that store external identifiers, such as unique identification numbers, and internal identifiers, such as the production batch name. View the sample product quantity in a sales rep’s possession by configuring product batch items.
products:
  - Life Sciences
release: "264"
---
# Set Up Data for Sample Inventory Management

Configure location types that serve as the sales representative’s inventory on hand,and define addresses for the inventory’s storage locations. To easily track product samples in the sample inventory workflow, configure production batches that store external identifiers, such as unique identification numbers, and internal identifiers, such as the production batch name. View the sample product quantity in a sales rep’s possession by configuring product batch items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Prerequisites

Before you start configuring data, make sure that you have the following records in place.

- To configure products, make sure you [create a Product (Product2)](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_configure_products_product_types.htm&release=264.0.0&type=5 "Help users to use the Product Hierarchy and the Product Territory Alignment settings by defining products and product types.") record.
- To designate it as a sample product, [create a corresponding Life Science Marketable Product (LifeSciMarketableProducts) record](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_configure_products_product_types.htm&release=264.0.0&type=5 "Help users to use the Product Hierarchy and the Product Territory Alignment settings by defining products and product types.").
- [Create users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_custom_profiles.htm&release=264.0.0&type=5 "Before you create Customer Engagement user records, create custom profiles for admins and standard users by cloning the System Administrator or Standard User profile.") who represent sales reps.

## Additional Information

To learn more about digital signature capture for samples distributed during a visit, see these resources.

- [Configure Sample Inventory Validation](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_sample_inventory_validation.htm&release=264.0.0&type=5 "Configure inventory validation to check if sales reps have sufficient physical stock when recording samples.")
- [Configure Signature Capture](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_signature_capture.htm&release=264.0.0&type=5 "Customize the layout, disclaimers, and branding of the signature capture page to ensure compliance when capturing electronic signatures from healthcare professionals. Ensure audit readiness by capturing an image of the entire signature page when it's signed-off.")

- **[Add an Inventory Location and Address for Sample Inventory Management](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_locations_addresses.htm&release=264.0.0&type=5)**  
    In Sample Inventory Management, the Location record represents the inventory that’s currently in a sales rep’s possession, rather than a physical location. Each sales rep is assigned a particular location to help you trace inventory. Create locations and add addresses for the storage of sample inventory.
- **[Create Production Batches for Sample Inventory](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_production_batches.htm&release=264.0.0&type=5)**  
    Manage and track inventory transactions by organizing products into batches. Products are tracked by batches across all inventory operations, counts, acknowledgments, returns, and disbursements.
- **[Create Product Items for Sample Inventory](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_product_item.htm&release=264.0.0&type=5)**  
    Product items help establish a one-to-one relationship between a product and a location. When the location is designated as an inventory location, product items represent the total quantity of a product assigned to a user as inventory.
- **[Create Product Batch Items for Sample Inventory](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_product_batch_item.htm&release=264.0.0&type=5)**  
    A product batch item establishes the relationship between the Product, Life Science Marketable Product, Production Batch, Product Batch Item, Location, and User records. It captures information about the product items allocated to a sales rep, organized by the batches that the products belong to. A product batch item record helps maintain compliance by keeping a sales rep within the defined disbursement limits. The allotted quantity is updated whenever the sales rep executes an inventory operation.