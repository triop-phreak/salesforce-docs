---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67824d52be85d91bfad7a3dccfe095e7a81458b99d4b7601219bc4a522728a47
title: Prepare Orders and Order Items Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_likelihood_prepare_orders_and_order_items_dataset.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_likelihood_prepare_orders_and_order_items_dataset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9ee5c220fb4ea5f11fe1f58b382314a24de244bb4c1f280cdb40b3f9112f7d3
description: During the template configuration, you can select an external Orders and Order Items dataset in the Scoring Framework for feature calculations. Prepare the dataset you want the app to use for generating predictions.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Prepare Orders and Order Items Dataset

During the template configuration, you can select an external Orders and Order Items dataset in the Scoring Framework for feature calculations. Prepare the dataset you want the app to use for generating predictions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

Ensure the dataset you prepare for generating predictions includes these fields with the exact API names:

Order Data   
| Label | API Name | Description |
| --- | --- | --- |
| Order ID | Id | A unique identifier for each order. |
| Bill To Contact ID | BillToContactId | An identifier for the contact to whom the bill is addressed. |
| Order Amount | TotalAmount | The total monetary value of the order. Indicates the sum of all items included in the order. |
| Created Date | CreatedDate | The date and time when the order was created. |

Order Items Data   
| Label | API Name | Type |
| --- | --- | --- |
| Order ID | OrderId | A unique identifier that links each item to its respective order. |
| Product ID | Product2Id | A unique identifier for the product being ordered. |
| Order Product ID | Id | A unique identifier for each order item. |
| Total Price | TotalPrice | The total price of the individual item in the order. Indicates the cost associated with each product item. |