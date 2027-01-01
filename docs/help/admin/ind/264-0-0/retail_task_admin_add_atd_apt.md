---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a091e8a2259f6766800da6e32b1197b3de08572b2412c6b6ff0378f0c89b4c4a
title: Associate an Assessment Task Definition to an Action Plan Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_add_atd_apt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_add_atd_apt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2db8ecd201e7e5a67d4f6713136c2458add9d91a70252ea45f06408f5458f4a
description: Add tasks that are commonly done together in a single action plan template. When you use a template for a visit, all the tasks are associated to the visit.
products:
  - Consumer Goods
release: "264"
---
# Associate an Assessment Task Definition to an Action Plan Template

Add tasks that are commonly done together in a single action plan template. When you use a template for a visit, all the tasks are associated to the visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. From the App Launcher, find and open **Action Plan Templates**.
2. Select the required template.
3. Click **Add Tasks**.
4. Select an assessment task definition.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note In one action plan template, you can add multiple Inventory Check, Planogram Check, and Promotion Check tasks but only one Order Creation or In-Store Survey task.
5. Select **Is Required** if you want to make the task mandatory to perform.
6. Enter a value for **Display Order**.
    
    The display order is the sequence to perform tasks in a visit. Each task gets a positive and unique value. When the action plan template is added to a visit, field reps assigned to the visit can see the tasks sequenced according to the display order. If the display order value isn’t entered, the tasks are sorted in alphabetical order. But if the display order is entered for only a few tasks, then the tasks with undefined display order are sorted in alphabetical order and appear at the top of the task list, followed by the defined tasks. If field reps create tasks while on a visit, then the newly created tasks are displayed at the end of the task list.
7. Save your changes.