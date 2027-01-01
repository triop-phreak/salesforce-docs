---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cdb745f388758896d268f96b5062a73327877c2ba3662f914649c48b793519d
title: Configure Bulk Timesheet Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_configure_bulk_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_configure_bulk_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e9adb1defbd3ce91236bf21ca84a44b120aa39aa0a8d6209910e8586f0a07b8
description: Supervisors can configure the settings to enable the bulk creation of timesheets.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Bulk Timesheet Creation

Supervisors can configure the settings to enable the bulk creation of timesheets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21274e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21274e61 ">To access Timesheets objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21274e61 ">Labor Cost Optimization Admin</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for Time Sheet, go to **Button , Link and Actions**.
    
    You can also configure a Bulk Creation of Time Sheet Entry and Time Sheet Entry Items as well.
2. Click **New Button or Link**.
3. In the Label field, enter Bulk Create.
4. In the Link field, enter: /lightning/cmp/ifstmsht\_\_createBulkTimesheetsModal.
5. Set the Behavior as **Display in existing window without sidebar or header**.
6. Save your changes.
7. From the object management settings for Time sheet, go to **List View Button Layout**.
8. Select **List View** and click **Edit**.
9. Add the **Bulk Create** button.
10. Save your changes.