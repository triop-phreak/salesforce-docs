---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85666ddcfaf822984ea0ef0777ee9da1dbdbc6b04f5b2fe64e14ba8f4e97f4c2
title: Create Timesheet Entry Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_create_timesheet_entry_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_create_timesheet_entry_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0478642165d36f101d288a477614012058911bf7d195b7e76ada04e1babff4c3
description: Field technicians can create and edit their timesheet entry items in the Timesheet tool available in the Field Service mobile app.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Timesheet Entry Items

Field technicians can create and edit their timesheet entry items in the Timesheet tool available in the Field Service mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41639e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41639e61 ">To access Timesheets objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41639e61 ">Labor Cost Optimization Resource</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure the two-step submission process is enabled. If the two-step submission process isn't enabled, the timesheet status is automatically updated to the **Submitted** status.

1. In the Field Service mobile app, tap **Timesheets**.
2. On the **Timesheet** page, edit or modify a timesheet entry in the **Hourly Breakdown** section.
    
    You can edit or modify a timesheet entry only if the two-step submission process is enabled. Otherwise, the timesheet is automatically submitted upon creation and can't be changed.
3. On the Timesheet Entry Item Details page, select the start ‌and end time. While selecting the time details, consider these timesheet entry item conditions:
    
    - The timesheet entry item must start after the timesheet entry starts and the item must end before the timesheet entry ends.
    - The start time is always before the end time.
    - Make sure there's no overlap between consecutive timesheet entry items.
    - Make sure the start time and end time of consecutive timesheet entry times is the same.
4. Select the pay type.
5. Select the overtime type and overtime approver, if applicable.
6. Tap **Done**.