---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07b8c7dee875d0e9c6f106943a8b4dc5df5cf9de1da463d98d1ce217dac28db3
title: Configure Timesheet Entry Item Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_configure_timesheet_entry_item_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_configure_timesheet_entry_item_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df405468c2603dc7e0c9f1fb2d372db8c6421ab5da9b574227c08274e69b2b99
description: Create custom fields on the TimeSheetEntryItem object and update page layouts to make sure that technicians can enter the necessary details during their shifts.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Timesheet Entry Item Fields

Create custom fields on the TimeSheetEntryItem object and update page layouts to make sure that technicians can enter the necessary details during their shifts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22007e61">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22007e61 ">To access Timesheets objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22007e61 ">Labor Cost Optimization Supervisor</td>

          </tr>
        </tbody>
      </table>

1. From Setup, select **Object Manager**.
2. Select **TimeSheetEntryItem**.
3. Select **Fields & Relationships**, and then select **New**.
4. Create the custom fields required for your business process.
    
    Note: **StartTime** and **EndTime** fields are of the type dateTime, but the user only enters the time. The system calculates the final dateTime by using the Timesheet’s **StartDate** plus the input time. The **Status** field is ignored.
5. Select **Page Layouts**.
6. Create a page layout or update an existing one to include your new fields.
7. Assign this page layout to the technician user profile to make sure that it’s used when creating a time sheet entry.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)
    
    Note If you add a field that is read-only for create or update operations, it’s removed from the mobile app regardless of the operation being performed. Only supported data types (text, picklist, lookup, number, date, dateTime, time, text area, and Long Text Area) appear on the mobile app.
8. If you added a custom or standard object as a lookup, verify that the technician has access to the object records and the timesheet item entries lookup field.
9. If access is missing, create a permission set.
    1. Go to **Object Settings** and select the object.
    2. Select **Edit** and turn on **Read and View All Records** permissions.
10. In **Object Settings**, select **Time Sheet Entry Item**.
11. Select **Field Permissions**.
12. Select **Edit** and turn on **Read** and **Write** permissions for the lookup field.
13. Save your changes.