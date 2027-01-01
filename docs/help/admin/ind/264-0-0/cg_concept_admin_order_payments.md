---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34a8341e620a397587bb6db19cc23212f07f36f4f5c022db62ef57ef4ab844e6
title: Order Payments in Retail Execution (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_order_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_order_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce901bfe0ff83e06a563c58c6441ede058c0910756be46d22e9969383ef17a53
description: Review payment details, such as the paid amount and payment method, from the Order Header page of the Consumer Goods offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Order Payments in Retail Execution (Enhanced Model)

Review payment details, such as the paid amount and payment method, from the Order Header page of the Consumer Goods offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The total value of an order is displayed as Gross Total Value, and the Paid Amount displays the amount paid for the order. The Payment Method specifies the payment mode of an order. These fields are read-only.

Payment information is displayed only if the Document Transaction Type of an order has one of these values: Cash Order, Credit Order, Cash Invoice, or Credit Invoice.

- **[Create an Order Payment Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_order_payment_template.htm&release=264.0.0&type=5)**  
    Create an order payment template to define the payment methods used for orders.
- **[Assign Inventory to an Order Payment Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_inventory_template_order_payment_template.htm&release=264.0.0&type=5)**  
    To make inventory available for orders, assign an inventory template and inventory transaction template to order payment templates.