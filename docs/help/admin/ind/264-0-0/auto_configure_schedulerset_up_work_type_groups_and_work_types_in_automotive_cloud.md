---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33feaa87bb2e8e340a0497970cd0173f9e1a864ecee6bfc44b12b44d496e5ee6
title: Set Up Work Type Groups in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_configure_schedulerset_up_work_type_groups_and_work_types_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_configure_schedulerset_up_work_type_groups_and_work_types_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c993488feb8df3f0001961884e97c35869533e297079ef91bd5a6e3cc16d0a37
description: Work type groups identify the type of services that you provide. For example, as an original equipment manufacturer, you can create multiple work types for services provided at your service centers, and at your dealer locations. In Automotive Cloud, create a single work type group record for Test Drive. When a user schedules a test drive for a lead or opportunity, the scheduling flow automatically guides a user to the relevant resources and time slots for a test drive. Create multiple work type group records for vehicle services such as full vehicle repair, wheel and tire alignment, parts replacement, and more. When a user schedules a service appointment for a vehicle, the scheduling flow lets a user select their desired work type.
products:
  - Automotive
release: "264"
---
# Set Up Work Type Groups in Automotive Cloud

Work type groups identify the type of services that you provide. For example, as an original equipment manufacturer, you can create multiple work types for services provided at your service centers, and at your dealer locations. In Automotive Cloud, create a single work type group record for Test Drive. When a user schedules a test drive for a lead or opportunity, the scheduling flow automatically guides a user to the relevant resources and time slots for a test drive. Create multiple work type group records for vehicle services such as full vehicle repair, wheel and tire alignment, parts replacement, and more. When a user schedules a service appointment for a vehicle, the scheduling flow lets a user select their desired work type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105347e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105347e63 ">To create a work type group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105347e63 ">Create access on Work Type Group</td>

          </tr>
        </tbody>
      </table>

Make sure that your Salesforce admin added the Category field to the Work Type page layout.

1. To create a work type group for test drives, follow these steps:
    1. In the Salesforce Scheduler Setup app, on the Work Type Groups tab, and click **New**.
    2. Enter a name such as Test Drive Appointment.
    3. Enter a description.
    4. Select **Active**.
    5. For Category, select **Test Drive**.
    6. Click **Save**.
2. To create work type groups for vehicle services, follow these steps:
    1. In the Salesforce Scheduler Setup app, on the Work Type Groups tab, and click **New**.
    2. Enter a name such as Body and Paint Work.
    3. Enter a description.
    4. Select **Active**.
    5. For Category, select **Vehicle Service**.
    6. Click **Save**.
    7. Repeat these steps for other types of services such as Periodic Checkup, Wheel Alignment, or Fuel Leak Inspection.