---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b39892d89ac57280a46cbebf58a8f32d4ba7a00af0a0954deaac7e6b256317a
title: Add a Quick Action for Contactless Signature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_assistant_cs_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_cs_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8292b705ea8e4d6bf6837a8ae26cc7bf31a9eca53675998fb0dea78fce519d73
description: Create an action to send customers a link to the Contactless Signature page.
products:
  - Field Service
release: "264"
---
# Add a Quick Action for Contactless Signature

Create an action to send customers a link to the Contactless Signature page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service Appointment Assistant managed package and permission set license are required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177896e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177896e78 ">To create quick actions and add them to page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177896e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Create the action that shares the service report with the customer.
    1. From the Object Manager in Setup, choose the object that includes the contact information and the service report (Service Appointments, Work orders, or Work Order Line Items).
    2. Click **Buttons, Links, and Actions**.
    3. Click **New Action**.
    4. For Action Type, select **Flow**.
    5. For Flow, select your copy of the **Create Document Recipient and Service Report** flow.
    6. Fill in the rest of the fields, and save your changes.
2. Add the action to the mobile layout.
    1. From the Object Manager, click **Page Layouts**, and open the mobile layout.
    2. From the layout editor, select **Mobile & Lightning Actions**.
    3. Drag your action into the Salesforce Mobile and Lightning Experience actions.
    4. Save your changes.

#### See Also

- [Connect a Flow to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_flow_connect.htm&type=5&language=en_US)