---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5be960f706ce2dcbec858d10700bae74882a13fc5b353e53a4e37bd8f963e93e
title: Record Multiple Shifts in a Day
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_record_multiple_shifts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_record_multiple_shifts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22ccd7a8c5c0bbf24690f5c3b699f8fcdb3d562281a95cd1b68fc2eef0715e8e
description: Field technicians who split their work between day and night crews and technicians who work intermittent hours on the same day can create and submit more than one shift in a single timesheet.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Record Multiple Shifts in a Day

Field technicians who split their work between day and night crews and technicians who work intermittent hours on the same day can create and submit more than one shift in a single timesheet.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10933e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10933e61 ">To access Timesheets objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10933e61 ">Labor Cost Optimization Resource</td>

          </tr>
        </tbody>
      </table>

1. In the Field Service mobile app, tap **Timesheets**.
2. Tap **Start my shift** to begin the first shift.
3. When the first shift ends, tap **End shift**.
4. Tap **Add Shift** and enter the start and end times, work order, activity type, and vehicle for the next shift.
    
    Time between shifts has been auto-populated with an hourly breakdown entry of Category "Between Shifts".
5. Repeat steps 3-4 for each additional shift. You can log up to 3 shifts in a day.
6. After the final shift, tap **Submit timesheet**.