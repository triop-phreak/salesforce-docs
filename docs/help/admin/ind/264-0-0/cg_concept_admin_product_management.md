---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da960baa6f199ff284300fea629b260bdbf145e6f0c1ce3d91d55aba67d1e924
title: Product Master Data Management (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_product_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_product_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 069b7c6668d1ea2e80449f86cb9f71717825af87b59df5fc9028eb6de03d8c1b
description: Manage finished products, bill of materials, advertising material, or competitor products by using product master data. Provide manufacturers a full view of a product's portfolio by organizing products in a hierarchy of product groups, such as categories, subcategories, or brands.
products:
  - Consumer Goods
release: "264"
---
# Product Master Data Management (Enhanced Model)

Manage finished products, bill of materials, advertising material, or competitor products by using product master data. Provide manufacturers a full view of a product's portfolio by organizing products in a hierarchy of product groups, such as categories, subcategories, or brands.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Product master data is interfaced from an ERP system. You can maintain additional product information, such as attachments and competitor products.

Review product master data for sellable products, product groups, and advertising materials for these details:

- Main product information, such as product types, UPC codes, and product hierarchy
- Product status
- Product logistics, such as units of measure, product size, weight, and height
- Price conditions

Use the Products module to:

- Create products, such as competitor products
- Maintain and edit additional product information, such as product attachments

Use condition templates to add product-specific conditions to a product and customer-specific product conditions to a customer or product.

Product master data stores these details:

- Product hierarchy
- Product attributes: Details such as product type, pack size, container type, and product form
- Product conditions: Pricing conditions for products
- Units of measure: Logistical units of a product

- **[Create Consumer Goods Cloud Product Templates (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_product_templates.htm&release=264.0.0&type=5)**  
    Product templates are the blueprints for creating products. Product templates specify the basic characteristics of products that can be created by using a template.
- **[Product Hierarchy in Retail Execution (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_product_hierarchy.htm&release=264.0.0&type=5)**  
    Use the product hierarchy to organize your product offerings in retail execution processes such as orders, promotions, or inventory. When you create a product, its product level determines its position in the product hierarchy. The product is added to the hierarchy when you assign a parent to the product.
- **[Create Products for Enhanced Model](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_products.htm&release=264.0.0&type=5)**  
    Product master data is imported from an ERP system. Use the Product module to create additional product records.
- **[Add a Unit of Measure for a Product (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_uom.htm&release=264.0.0&type=5)**  
    You can define multiple units of measure (UoMs) for each product. Use UoMs to efficiently manage orders for a product and its distribution.
- **[Create Penny Perfect Pricing Condition Templates (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_condition_template.htm&release=264.0.0&type=5)**  
    Create condition templates to define the behavior of conditions and to reference to customers, products, or both. Depending on the reference, you can create customer conditions, product conditions, or customer-specific product conditions.
- **[Add a Product Image for the Consumer Goods Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_product_image.htm&release=264.0.0&type=5)**  
    Add an image for a product that is shown for the product in the Consumer Goods Cloud offline mobile app.