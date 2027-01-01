---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a78660169d9479746154232054444e840217f983eb21c9108d36c408cee53367
title: Create Work Plan Template entries for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_create_work_plan_template_entry.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_work_plan_template_entry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1005ccadb309b0ead8d9799603707e67fde0c13dfbff979a59b8216ab200dca4
description: Each task under a work plan template’s group is represented using work plan template entry records and their associated work step entry record.
products:
  - Health
release: "264"
---
# Create Work Plan Template entries for Home Health

Each task under a work plan template’s group is represented using work plan template entry records and their associated work step entry record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43746e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43746e63 ">To create work plan template entries</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43746e63 ">Create on work plan template entries</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43746e63 ">To create work step templates</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43746e63 ">Create on work step templates</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Work Plan Templates**.
2. Open the relevant work plan template and click the **Related** tab.
3. In the Work Plan Template Entries related list, click **New**.
4. Ensure that the record selected in the Work Plan Template field is the work plan template that you’re adding the task to.
5. In the Work Step Template field, either select an existing work step template, or click **New Work Step Template**.
    1. Enter a name and description for the step and select **Active**.
    2. If you want to make the task a simple checklist item, leave the Action Definition field blank. If you want to use a flow for the task, select an appropriate flow in the Action Definition field.
        
        You can only use flows in work steps that have the process type set as Field Service Mobile Flow.
    3. Click **Save**.
    4. Back on the New Work Plan Template Entry page, ensure the work step template that you created is selected in the Work Step Template field.
6. For Execution Order, enter a value ithat determines how tasks within the group are sorted.
7. Save the work plan template entry.

Repeat these steps to create all the tasks that belong to a work plan template. Next, define the conditions that determine when you use work plan templates to generate work plans.