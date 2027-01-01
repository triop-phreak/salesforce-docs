---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb03cb02dd60ca16824b56a05859439ef2f1ead7d93a196d062236709487f980
title: Create an Assessment Task Record Page (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_create_assessment_task_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_create_assessment_task_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c7fab1223c8adca9ba4d901479af5678738fac6bdb1e4d7be8f5c77cc19bf56
description: An assessment task record page allows your user to access assessment task-related data.
products:
  - Consumer Goods
release: "264"
---
# Create an Assessment Task Record Page (Base Model)

An assessment task record page allows your user to access assessment task-related data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. From Setup, enter Lightning App Builder in the Quick Find box, and then select **Lightning App Builder**.
2. Click **New**.
3. Select **Record Page**, and click **Next**.
4. Enter a label, such as Assessment Task Record Page.
5. For Object, select **Assessment Task** and then click **Next**.
6. Select the One Region layout, and click **Done**.
    
    Alternatively, you can clone the Consumer Goods Assessment Task Record Page from the CLONE SALESFORCE DEFAULT PAGE tab.
7. Drag the required components onto the page.
    
    You can drag these components.
    
    - Planogram List
    - In-Store Products
    - Promotion List
    - Inventory Check
    - Consumer Goods Survey List
8. Select **Phone** from the dropdown list on the top of the page.
9. Click anywhere on the component to select it and in the Properties pane, review the attributes, and change them according to your needs.
    
    You can change these attributes:
    
    - For Planogram List:
        - Show title
        - Show progress bar
        - Show summary
        - Show progress ring
        - Show number of products
        - Show status
        - Show in-store location
    - For In-Store Products:
        - Show header
        - Show summary
        - Include Show Favorites checkbox
        - include Add All Products to Cart button
        - Show product image
        - Show price
    - For Promotion List:
        - Show header
        - Show summary
        - Show progress bar
        - Show progress ring
        - Show in-store location
    - For Inventory Check:
        - Show title
        - Show progress bar
        - Show summary
        - Show location filter
        - Show section title
10. Save your changes.