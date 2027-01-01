---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecd2f842f4e529f3d914729996fac3b0b9ddc160d27ba9474888b6bf3b3ed568
title: Enable Advanced Assortments with Templates (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_assortment_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_assortment_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a2ca7a024f30f2a96af1454a148626f6ee1979e3e93be057a017fcc6e458215
description: To work with product assortments, create assortment templates that act as a blueprint for creating product assortments.
products:
  - Consumer Goods
release: "264"
---
# Enable Advanced Assortments with Templates (Enhanced Model)

To work with product assortments, create assortment templates that act as a blueprint for creating product assortments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

You can use one of these templates to create an assortment template.

- Assortment List: A long-term agreement between you and a retail account. An authorization list contains products available for a customer org and its subordinate stores, and the target values to be maintained for these products. When an order or survey is created for an account, these products are available in the order disposal list and their target values (for price and facings) act as the preset values for surveys. Assortment lists are also called listings, authorization lists, or assortments.
- Customer Selling Assortment: A group of products that acts as a listing for independent customers or stores that don’t have an assortment list. For example, a mom-and-pop store doesn’t have a set of products that they usually sell. So, create a customer selling assortment for the products these kinds of stores sell.
- Sales Document Assortment: Order-specific assortment. To use the products of a sales document assortment in an order disposal list, associate the relevant order template with the sales document assortment.

Here’s a typical workflow that shows how to manage advanced product assortments.

![Diagram showing a workflow of the tasks performed to manage product assortments by different personas.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_assortments_for_order.png)

As an admin, you can manage product assortment templates and change the record type of product assortment templates.

- **[Create an Assortment Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_prod_assort_temp.htm&release=264.0.0&type=5)**  
    Create product assortment templates to group products or product groups.
- **[Change an Assortment Template Record Type (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_change_prod_assort_temp_type.htm&release=264.0.0&type=5)**  
    The product assortment type depends on the record type of the template that's used to create the assortment.