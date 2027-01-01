---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ccc81158b6fc13c9326e54430b640e7160e6ff4d45f6696e5a3edda57c7840d
title: Deactivate or Reactivate Recurring Schedules for Action Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans_deactivate_recurring_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_deactivate_recurring_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87a4334f7e7f0d109613be4748c293e266ccd902e31391193c251c4f9866a2a9
description: When you create a recurring schedule, it’s activated by default. If you don’t want to use a recurring schedule, you can deactivate it. Deactivating a recurring schedule stops it from running until you reactivate it.
products:
  - Manufacturing
release: "264"
---
# Deactivate or Reactivate Recurring Schedules for Action Plans

When you create a recurring schedule, it’s activated by default. If you don’t want to use a recurring schedule, you can deactivate it. Deactivating a recurring schedule stops it from running until you reactivate it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d5861e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5861e66 ">To configure Action Plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5861e66 ">
              <p>Action Plans permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Modify All Data </p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the action plan for which you want to deactivate the associated recurring schedule.
2. On the action plan details page, click the dropdown arrow to view more actions, and then click **Recurrence Schedule**.
3. Select the **Deactivate** checkbox, and then save your changes.
4. If you want to reactivate the recurring schedule, open the action plan that contains the associated deactivated recurring schedule.
5. On the action plan details page, click the dropdown arrow to view more actions, and then click **Recurrence Schedule**.
6. Deselect the **Deactivate** checkbox, and then save your changes.