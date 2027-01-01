---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcc4781e2d4b60e01eefbeccb689a4ff0e226776137f5cc4db267e7e18e65b8c
title: Create Goal Assignments for Territory Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_key_account_management_create_goal_assignments_territory_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_create_goal_assignments_territory_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6efeecd7c732af8beee44c4bf91ce9563ed80e27c9da963cb477e15b1c9d6e68
description: Define a blueprint for achieving your territory’s business targets. You can add goals directly in the plan or import them from a template.
products:
  - Life Sciences
release: "264"
---
# Create Goal Assignments for Territory Plans

Define a blueprint for achieving your territory’s business targets. You can add goals directly in the plan or import them from a template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96315e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96315e68 ">To create goal assignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96315e68 ">Life Sciences Key Account Management permission set</td>

          </tr>
        </tbody>
      </table>

## Create Goal Assignments

Define a goal assignment by using global, territory, and affiliate goal definitions of any type.

1. From the App Launcher, find and select Territory Business Plans and select a record.
2. Go to the Goal Assignment tab.
3. To create a goal assignment, click **New**, and add the following details.
    1. Select a goal assignee.
    2. Make sure that the record selected in the Parent Record field is the territory plan that you’re adding the goal.
    3. Add a goal definition.
    4. Save your changes.

## Import Goal Definition Templates into a Goal Assignment

Incorporate proven strategies from predefined templates to enhance your territory business plans. You can add only active goal definitions that are of type Top Goal

For a selected territory business plan, you can import goal definitions into a goal assignment only once. However, you can add goal definitions to a territory business plan multiple times by using the New button.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note To filter goal definitions, action plans, and tasks by selecting the product associated with the goal definition, make sure your admin creates Goal Definition Product records.

1. From the App Launcher, find the Territory Business Plan record into which you want to import a template.
2. Go to the Goal Assignment tab, and click **Import Template**.
3. In the Select Goal Definitions window, choose action plans and assessment tasks to add to your goal assignments.
    
    Search for records and filter your search by selecting the product associated with the goal definition.
4. To review your selection, click **Next**.
5. Save your changes.