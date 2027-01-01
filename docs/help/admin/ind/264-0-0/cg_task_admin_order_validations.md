---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b10b143397bd9b27c277f4d397ca5d88214448b55f89360c7c264e9e424705d6
title: Validation Checks for an Order (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_order_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_order_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c868ed26c75a9d34d557ed98e86e48a1322ee7612213857b1c7e54cb6ac23809
description: When you create an order, the system performs certain checks. Keep these validation checks in mind before submitting an order through the Consumer Goods Cloud Desktop app.
products:
  - Consumer Goods
release: "264"
---
# Validation Checks for an Order (Enhanced Model)

When you create an order, the system performs certain checks. Keep these validation checks in mind before submitting an order through the Consumer Goods Cloud Desktop app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Checks are run for these validations for the products in an order:

- The product is active.
- The product has at least one default UoM—Is Order Unit and Order Ability are set to True. Only products with default UoM are shown in the order items.
- The product has at least one UoM with Is Price Unit set to True.
- If Consider Field Availability is set to True in the Order template, then the order date is between the product’s Field Valid From and Field Valid To dates.
- If Consider Delivery State is set to Yes in the order template, then the order date is between the product’s Delivery Valid From and Delivery Valid To dates.
- Order Template is active and the association of Order Item Template with Order Template is also active.

Here are the checks for prepopulation of products from closed listings in the order items screen. If all the conditions are valid, then only products that are part of the closed listing can be added to the order.

- Consider Listing is set to Yes in Order templates and Closed Listing is set to Yes in the Order Item template.
- The record type is Assortment List in product assortment templates.
- Order date ranges from Valid From and Valid To dates in Assortment Products.
- Product Assortment Template and Assortment Product are active.
- Product Assortment Obligatory is set to Yes. If Product Assortment Obligatory is set to No for any authorization list associated with the account, then the checks for prepopulation of products from closed listing are not valid.

The system doesn’t perform the checks while submitting an order in these scenarios:

- When a free item is added—Order Items where the Parent Type isn’t null.
- Order Items where the Product Type is Empty.
- Order Items where the Product Type is Promotion.