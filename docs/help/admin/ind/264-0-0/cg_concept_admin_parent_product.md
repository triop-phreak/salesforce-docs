---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 457d4225b88af7444650893eee90ac2db14da3a31c65285c89352ba59b402278
title: Parent Product (Product Group) - (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_parent_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_parent_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b731bba55d69877a1e143fcf0e60d953ecc6f81f3cb89a712cbbbc653f580ab2
description: Product group refers to a parent of the product or a product group. For a parent product, always use product Template with the type as product group.
products:
  - Consumer Goods
release: "264"
---
# Parent Product (Product Group) - (Enhanced Model)

Product group refers to a parent of the product or a product group. For a parent product, always use product Template with the type as product group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Product or product groups are differentiated by using the record type and are mapped to the corresponding product templates. As a result, a product or product group must be assigned to a Product Template. Both product group and product are stored in the standard Product2 object.

A product or product group can only have one parent product, but each product group can contain multiple subgroups or multiple individual products at the lowest level.

- **[Assign a Parent Product to a Product (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_parentproduct.htm&release=264.0.0&type=5)**  
    Assign a Parent Product or Product Group to another product group or to a product level in the dynamic product hierarchy. Generally, product hierarchy information is fetched from an ERP system, but you can manually define parent products for products and product groups. To add a product to a hierarchy that is valid for a specific time, assign a parent to the product.