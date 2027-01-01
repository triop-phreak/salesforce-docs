---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fddce2ffe9e40458daef6888258a55ef64874656d8f3ac830dc4a3f7e321c00
title: Submit Timesheets in Two Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_submit_timesheets_in_two_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_submit_timesheets_in_two_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a61bf389a21c84b17997b091fbe187ef3ed38a5cf60d9b88e51fa0f815021b8c
description: Verify your hourly breakdowns and perform data overrides before finalising your timesheet submission.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Submit Timesheets in Two Steps

Verify your hourly breakdowns and perform data overrides before finalising your timesheet submission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d25845e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25845e74 ">To verify and submit a timesheet:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25845e74 ">Timesheets Objects for Mobile Users</td>

          </tr>
        </tbody>
      </table>

1. Open your timesheet and click Verify.
    
    This action generates your **Time Sheet Entry Items** and the **Wage Type Summary**.
2. Review the **Time Sheet Entry Item** card to ensure your hours and pay types are calculated correctly.
3. If corrections are required, edit the entry items manually.
    
    For example, you can adjust the end time of an entry or create a new entry with the pay type set to **Overtime**.
4. Observe the **Summary Card** for live updates as you edit or delete items.
    
    The system automatically recalculates values on the fly when the data source is set to entry items.
5. Click **Submit** to finalize the timesheet and update the final wage summary in the system.