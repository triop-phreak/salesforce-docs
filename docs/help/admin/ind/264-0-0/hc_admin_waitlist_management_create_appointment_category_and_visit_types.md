---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dffb623221d2480490b7b192edc175845c2f580222d96832ef1dbe8af9155e4
title: Create an Appointment Category and Visit Types for Waitlist Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_waitlist_management_create_appointment_category_and_visit_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_create_appointment_category_and_visit_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88418a5f40ad7792ba5501dedea6fa237025f2150d66a49ba94e40509c59d7c7
description: Follow these prerequisite steps to prepare your org for Waitlist Management.
products:
  - Health
release: "264"
---
# Create an Appointment Category and Visit Types for Waitlist Management

Follow these prerequisite steps to prepare your org for Waitlist Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d188144e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d188144e66 ">To use Health Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d188144e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager, select **Work Type**, and then from Page Layouts, select **Work Type Layout**.
2. If not visible on the layout, add Appointment Category to the layout and save your change.
3. Create an appointment category for waitlists.
    1. From the App Launcher, go to **Appointment Categories**.
    2. Click **New**.
    3. Enter a name that indicates this category is for waitlist appointments.
    4. Select the **Regular** and **Drop In** options.
    5. Save your changes.
4. Make visit types eligible for waitlist appointments.
    1. From the App Launcher, go to **Work Types**.
    2. Create a new visit type or edit an existing visit type.
    3. In Appointment Category, select the category you created for waitlist appointments.
    4. Save your changes.
    5. Repeat these steps for each new or existing visit type that you want to make eligible for waitlist appointments.