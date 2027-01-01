---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36fc249d0d5d52da255fabcf74e5059da6248caf9c504abb28588c8d64f06e66
title: Create a Visit Record Page (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_create_visit_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_create_visit_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2eb25ac7e47be1d8325f7fd8e95be0f31d68d01f9a577496db3033cd0a31b733
description: A visit record page allows your user to access visit related data.
products:
  - Consumer Goods
release: "264"
---
# Create a Visit Record Page (Base Model)

A visit record page allows your user to access visit related data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. From Setup, enter Lightning App Builder in the Quick Find box, and then select **Lightning App Builder**.
2. Click **New**.
3. Select **Record Page**, and click **Next**.
4. Enter a label, such as Visit Record Page.
5. For Object, select **Visit** and then click **Next**.
6. Select the **One Region** layout, and click **Done**.
    
    Alternatively, you can clone the Consumer Goods Visits Record Page from the CLONE SALESFORCE DEFAULT PAGE tab.
7. Drag the required components onto the page.
    
    You can drag these components.
    
    - Visit Action
    - Visit Details
    - Visit Overview
8. Select **Phone** from the dropdown list on the top of the page.
9. Click anywhere on a component to select it, and then in the Properties pane, review the attributes, and change them according to your needs.
    
    - For the Visit Details component, you can change these attributes:
        - Show progress ring
        - Display previous visits header
        - Display previous orders header
        - Display store details header
        - Display account details header
    - For the Visit Overview component, you can select the fields to display in the component. You can select multiple fields, but only the first three fields are displayed.
10. Save your changes.