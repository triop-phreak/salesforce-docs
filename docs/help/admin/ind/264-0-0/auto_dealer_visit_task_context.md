---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f6b5cce9a8df356bfb8d765b72b6221dc4ec9b7be97411fbc3d9af5c05d3526
title: Add Context for Tasks Performed During Dealer Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_dealer_visit_task_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_dealer_visit_task_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57a1e402b59d282d34d978c6a5c4b1af12b1c2b7ba29f6b0e644e074abe25a4b
description: Make dealer visits more meaningful by relating other Salesforce records with the tasks that evaluation officers perform during a visit. Sales managers can use Generic Visit Task Context records to relate a task with a specific context, such as the dealer’s Account record, a Sales Agreement record, or even an Asset Warranty record. For example, you can create a task for checking the promotion banners at a dealer showroom and relate the relevant Promotion record as the task context.
products:
  - Automotive
release: "264"
---
# Add Context for Tasks Performed During Dealer Visits

Make dealer visits more meaningful by relating other Salesforce records with the tasks that evaluation officers perform during a visit. Sales managers can use Generic Visit Task Context records to relate a task with a specific context, such as the dealer’s Account record, a Sales Agreement record, or even an Asset Warranty record. For example, you can create a task for checking the promotion banners at a dealer showroom and relate the relevant Promotion record as the task context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69871e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69871e63 ">To create generic visit task contexts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69871e63 ">
              <ul>
                <li>Partner Visit Management permission set</li>

                <li>Create access on Generic Visit Task Context</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

A task can be related to multiple context records. For example, an evaluation officer is assigned a task to follow up on a sales agreement with a dealer. You can relate this task with a sales agreement record, the dealer’s account record, and the product records that are part of the agreement.

1. From the App Launcher, find and select **Generic Visit Task Context**, and then click **New**.
2. Enter a name and a description for the task.
3. Click the down arrow for Context, select an object, and then select the required record.
4. To mark the task as a definition, for Status, select **Is Defined**.
5. To mark the task as mandatory, select **Required**.
6. Select the start date, the end date, and the time.
7. Save your changes.
    
    You can view the list of Generic Visit Task Context records related to a task on the Generic Visit Task Context Relations related list of the task.
    
    ![A visit task context record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_visits_task_context.png)