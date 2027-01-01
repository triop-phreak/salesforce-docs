---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d09a1f059d7af3217f224e5fbf3ba11f1811e8fab3693cbb127d10699a6f054
title: Create an Order Record Page (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_create_orders_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_create_orders_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23e5122dcd44469b845dbf5e98c3721157b08e2c90e8f9f425ceb70d14b5d816
description: An order record page allows your user to access order-related data.
products:
  - Consumer Goods
release: "264"
---
# Create an Order Record Page (Base Model)

An order record page allows your user to access order-related data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. From Setup, enter Lightning App Builder in the Quick Find box, and then select **Lightning App Builder**.
2. Click **New**.
3. Select **Record Page**, and click **Next**.
4. Enter a label, such as Order Record Page.
5. For Object, select **Order** and then click **Next**.
6. Select the **One Region** layout, and click **Done**.
    
    Alternatively, you can clone the Consumer Goods Order Record Page from the CLONE SALESFORCE DEFAULT PAGE tab.
7. Drag the required components onto the page.
    
    You can drag these components.
    
    - Order Details
    - Cart Review
8. Select **Phone** from the dropdown list on the top of the page.
9. Click anywhere on the **Cart Review** component to select it.
10. In the Properties pane, review the attributes, and change them according to your needs.
    
    You can change these attributes:
    
    - Show product image
    - Show Remove Item button
    - Show price
11. Save your changes.