---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16831f81ddb313aee2dbe69f8dc47668c498d3f9eb82be7908c21dc63bfc8726
title: Prepare Orders and Order Items Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_likelihood_of_contacts_prepare_orders_and_order_items_dataset.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_likelihood_of_contacts_prepare_orders_and_order_items_dataset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42eb6392a8e22a53082b2e7f800ad47ed8d1cb6720aa3d1ea7f237b33666c457
description: During the template configuration, you can select an external Orders and Order Items dataset in the Scoring Framework for feature calculations. Prepare the dataset that you want the app to use for generating predictions.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Prepare Orders and Order Items Dataset

During the template configuration, you can select an external Orders and Order Items dataset in the Scoring Framework for feature calculations. Prepare the dataset that you want the app to use for generating predictions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

Ensure the dataset that you prepare for generating predictions includes these fields with the exact API names:

Order Data   
| Label | API Name | Description |
| --- | --- | --- |
| Order ID | Id | A unique identifier for each order. |
| Bill To Contact ID | BillToContactId | An identifier for the contact that the bill is addressed to. |
| Order Amount | TotalAmount | The total monetary value of the order. Indicates the sum of all items included in the order. |
| Created Date | CreatedDate | The date and time when the order was created. |

Order Items Data   
| Label | API Name | Type |
| --- | --- | --- |
| Order ID | OrderId | A unique identifier that links each item to its respective order. |
| Product ID | Product2Id | A unique identifier for the product that's being ordered. |
| Order Product ID | Id | A unique identifier for each order item. |
| Total Price | TotalPrice | The total price of the individual item in the order. Indicates the cost associated with each product item. |

When creating a dataset with additional features, include a column labeled 'isTraining' to indicate whether the data point is part of the training set. Refer to the image for an example.

![Sample Dataset](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/sample_dataset_for_referral_prediction.png)