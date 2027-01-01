---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f66401523f6d45f349b0b9f358983a2933289fa556e1c188c9e19ee6d9ed6b9
title: Extend Data Capture with Custom Forms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_extend_data_capture_custom_forms.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_extend_data_capture_custom_forms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2120a9ebfcd363847e39076600d819910750dcc7945bb3ca964d120d70bdf303
description: Enhance your data collection by creating Data Capture Forms and associating them with Timesheets or service resources.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Extend Data Capture with Custom Forms

Enhance your data collection by creating Data Capture Forms and associating them with Timesheets or service resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18170e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18170e61 ">To access Timesheets objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18170e61 ">Labor Cost Optimization Supervisor</td>

          </tr>
        </tbody>
      </table>

1. Create your Data Capture Forms.
2. From **Setup**, select **Object Manager**.
3. Find and select **Time Sheet** or **Service Resource**.
4. Select **Page Layouts**.
5. Select the existing layout that you want to update.
6. Add the **Form** entity to the related list on the layout.
7. Associate the Data Capture Form with the Time Sheet or Service Resource by using one of the following methods:
    
    1. **Manual**: Open a **Time Sheet** record, go to the **Forms** related list, and manually create a form.
    2. **Automatic**: Create a record-triggered flow for the **Time Sheet** object that automatically associates the data capture form while creating a time sheet.
    
    The Data Capture Form name and description appear to technicians as the last card on both the **Timesheet** and **Home** pages in the mobile app.