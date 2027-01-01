---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbbdf42b0d6272d4f86c9ec12887f571fd6aab755695f6fd6cb5d0e8f0e70f42
title: Associate an Assessment Task Definition to an Assessment Indicator Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_assoc_atd_aid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_assoc_atd_aid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b767f1e93b348ce0ae454448e4cb5406299a44e20a1f6c7f21ad56420bd62fe
description: You can add an assessment task definition in an action plan template after the assessment task definition is associated with an assessment indicator definition.
products:
  - Consumer Goods
release: "264"
---
# Associate an Assessment Task Definition to an Assessment Indicator Definition

You can add an assessment task definition in an action plan template after the assessment task definition is associated with an assessment indicator definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. From the App Launcher, find and open **Assessment Task Definition**.
2. Select the assessment task definition.
3. On the Related tab, under Assessment Indicator Definition, click **Add**.
4. Select an assessment indicator definition.
    
    The assessment indicator definitions that you associate define the type of data that a field rep must capture while performing this task. For example, for an assessment definition task with **Inventory Check** as an assessment indicator definition task type, select an assessment indicator definition that has **Number** as an indicator field type.
5. Enter **Display Order** value.
    
    The display order is the sequence to perform tasks in a visit. Each task gets a positive and unique value. When the action plan template is added to a visit, field reps assigned to the visit can see the tasks sequenced according to the display order. If the display order value isn’t entered, the tasks are sorted in alphabetical order. But if the display order is entered for only a few tasks, then the tasks with undefined display order are sorted in alphabetical order and appear at the top of the task list, followed by the defined tasks. If field reps create tasks while on a visit, then the newly created tasks are displayed at the end of the task list.
6. Save your changes.