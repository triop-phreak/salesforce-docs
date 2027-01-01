---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a0393e5d56c562408405eb1039554ef814a1afe5f2cbf1935781b7dbb216490
title: Create or Edit Recurring Schedules for Action Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans_create_edit_recurring_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_create_edit_recurring_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06495481bc2ee12cee22fab5b1786c38abb86601f90b301496612b1be54bcf80
description: Create a recurring schedule for an action plan if you want the action plan to repeat periodically. You can change a recurring schedule after you've created it.
products:
  - Manufacturing
release: "264"
---
# Create or Edit Recurring Schedules for Action Plans

Create a recurring schedule for an action plan if you want the action plan to repeat periodically. You can change a recurring schedule after you've created it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d1040e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1040e66 ">To configure Action Plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1040e66 ">
              <p>Action Plans permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Modify All Data </p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the action plan for which you want to either create or edit a recurring schedule.
2. On the action plan details page, click the dropdown arrow to view more actions, and then click **Recurrence Schedule**.
3. Select a date for the recurring schedule to start.
4. Select a recurrence pattern: Weekly, Biweekly, Monthly, Quarterly, or Yearly.
5. If you selected either the Weekly or Biweekly option, select days of the week.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/images/icon_note.png)
    
    Note You can select one or more days.
6. Select an option for the recurring schedule to end:
    - **End on Date**: Select a date for the recurring schedule to end.
    - **End After Number of Recurrences**: Enter an occurrence count that's greater than 0. The recurring schedule ends after the specified occurrences.
7. Save your changes.