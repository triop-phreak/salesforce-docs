---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55fd2eb8694ab13b89a25d968ddd679a6a1b8d91856fa8b4ee38137a181fb7b6
title: Add Values to Task Type Picklist (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_add_task_type_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_add_task_type_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4bd784a073180a75c36249e02d8b04a49378bf5b5b06f0fa2c4e089ce1b3cff
description: You can manually enhance the Task object by adding picklist values to the Task Type Picklist.
products:
  - Consumer Goods
release: "264"
---
# Add Values to Task Type Picklist (Enhanced Model)

You can manually enhance the Task object by adding picklist values to the Task Type Picklist.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

1. From Setup, go to Object Manager, and then find and select **Task**.
2. Click **Fields & Relationships** and perform these steps.
    1. Click **Type**.
    2. In the Task Type Picklist Values section, click **New**.
    3. Add these picklist values:
        
        - Inquiry
        - Complaint
        - Order
        - Placement
        - Service
        - Vehicle
        - Time Entry
        - Training
        - Company
        - Private
3. Save your changes.
4. Click **Record Types**, and then click **User Notification**.
5. From Picklists Available for Editing, for the Type picklist, click **Edit**.
6. Select all picklist values.
7. Select an option for default, and then save your changes.
8. Click **Record Types**, and then click **User Task**.
9. From Picklists Available for Editing, for the Type picklist, click **Edit**.
10. Select all picklist values.
11. Select an option for default, and then save your changes.