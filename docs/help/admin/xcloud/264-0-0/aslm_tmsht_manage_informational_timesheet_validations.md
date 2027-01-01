---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f5fa7e298a8444a450347602482402a4a67dccdc07dd6558429cf243e4b48cf
title: Manage Informational Timesheet Validations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_manage_informational_timesheet_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_manage_informational_timesheet_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b0739a27628d2e4f1371648837f433447a8c5a5d34598227818a49a50bfcc81
description: Review non-blocking informational messages regarding your shift and entry consistency while proceeding with your timesheet verification.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manage Informational Timesheet Validations

Review non-blocking informational messages regarding your shift and entry consistency while proceeding with your timesheet verification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d14841e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14841e74 ">To navigate informational validations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14841e74 ">Timesheets Objects for Mobile Users</td>

          </tr>
        </tbody>
      </table>

1. Create or edit your timesheet entries as required.
2. Review any informational error messages that appear under the **Error** tag.
    
    These messages appear if a shift has not ended, entries are not consecutive, or if start and end times do not match the overall timesheet.
3. If you see a **Shift Not Ended** message, you may click the large blue **End Shift** button or proceed to the next step.
4. Click **Verify** to check your payment and time calculations.
    
    The system allows you to verify even if informational messages are present.
5. Click **Submit** to finalize your entries.
    
    Upon clicking **Submit**, the system automatically ends your shift in the background and clears the **End Shift** button.