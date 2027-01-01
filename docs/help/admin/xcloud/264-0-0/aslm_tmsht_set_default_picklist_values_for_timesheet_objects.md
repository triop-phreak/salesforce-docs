---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8992bf7322656ac2fb5748db3ce6b8f4e4ea49ed4bdc7c64084ba6f1dc74108
title: Set Default Picklist Values for Timesheets and Labor Cost Optimization Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_set_default_picklist_values_for_timesheet_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_set_default_picklist_values_for_timesheet_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4159c26cecbf5e12b03b77a22770bc6763494013236fdc8e2970bded4821c24
description: Set the "new" picklist value as a default selection for time sheet, time sheet entry, and time sheet entry item objects.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Default Picklist Values for Timesheets and Labor Cost Optimization Objects

Set the "new" picklist value as a default selection for time sheet, time sheet entry, and time sheet entry item objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6282e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6282e61 ">To access Timesheets objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6282e61 ">Labor Cost Optimization Admin</td>

          </tr>
        </tbody>
      </table>

Set the default value in the status field so that all automatically created timesheets are set to the "New" status.

Repeat these steps for the objects:

- Time Sheet
- Time Sheet Entry
- Time Sheet Entry Item

1. In Setup, click **Object Manager**.
2. Find and select an object.
    
    For example, in the Quick Find box enter Time Sheet, and then select **Time Sheet**.
3. Click **Fields and Relationships**.
4. Click **Status**.
5. Under Status Picklist Values, for the New value, click **Edit**.
6. Select **Make this value the default for the master picklist**.
7. Save your changes.
8. Repeat the steps for the Time Sheet, Time Sheet Entry, and Time Sheet Entry Item objects.