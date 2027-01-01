---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95229a28849a777958a2a646bd07368ab518c6075072c236f835474232be287e
title: Create Tasks for Dealer Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_create_a_visit_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_create_a_visit_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13e6b1bbf7127a816d004c1718832d1f363813fa9c373a76bb119e88b8dac190
description: Create tasks for district managers and evaluation officers to perform during dealer visits. For example, the officer can check on the ongoing promotions at the dealer showrooms, discuss monthly targets or incentives with the dealer representatives, and upsell spare parts or accessories. The information and metrics collected by evaluation officers during these tasks provide helpful insights into dealer performance. Sales managers can define their own tasks and associate their own assessment indicators with the tasks to capture key business and performance metrics.
products:
  - Automotive
release: "264"
---
# Create Tasks for Dealer Visits

Create tasks for district managers and evaluation officers to perform during dealer visits. For example, the officer can check on the ongoing promotions at the dealer showrooms, discuss monthly targets or incentives with the dealer representatives, and upsell spare parts or accessories. The information and metrics collected by evaluation officers during these tasks provide helpful insights into dealer performance. Sales managers can define their own tasks and associate their own assessment indicators with the tasks to capture key business and performance metrics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120290e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120290e63 ">To create generic visit tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120290e63 ">
              <ul>
                <li>Partner Visit Management permission set</li>

                <li>Create access on Generic Visit Task</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

When a sales manager creates a generic visit task, the manager always selects the task as a definition. The runtime equivalent of the task is created automatically when the evaluation officer starts the task on their mobile app.

1. From the App Launcher, find and select **Generic Visit Tasks**, and then click **New**.
2. Enter a name and a description for the task.
3. To mark the task as a definition, for Status, select **Is Defined**.
4. To mark the task as mandatory, select **Required**.
5. Select the start date, the end date, and the time.
6. Enter a numeric value for Sequence.
7. Save your changes.
    
    ![A visit task record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_visits_task.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note If you use the Generic Visit Tasks related list on a Visit record to create a task, the Visit field is auto-populated.