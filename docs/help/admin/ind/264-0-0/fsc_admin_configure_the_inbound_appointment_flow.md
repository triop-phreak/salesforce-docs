---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28fedde2dce00044db93577f6d07e99ac5010a6c74897f7523d65b12ca88b18d
title: Configure the Inbound Appointment Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_configure_the_inbound_appointment_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_the_inbound_appointment_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84ebbc53a3cfed51646dacd211bcf4e1ffcece28e71a0e25ac67b88850901b0b
description: To let you portal users schedule new appointments, clone and activate the new inbound appointment flow and add it to your Experience Cloud Portal.
products:
  - Financial Services
release: "264"
---
# Configure the Inbound Appointment Flow

To let you portal users schedule new appointments, clone and activate the new inbound appointment flow and add it to your Experience Cloud Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where <span>Financial Services Cloud</span> license is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d160500e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160500e57 ">To customize a Financial Services Client Portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160500e57 ">
              <p>Be a member of the portal AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the portal AND View Setup and Configuration AND an Experience Cloud admin,
                publisher, or builder in that portal</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160500e57 ">To activate or deactivate a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160500e57 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. Clone and activate the inbound appointment flow.
    1. From Setup, in the Quick Find box, enter Flows, and then click **Flows**.
    2. In the list view, locate and click **Inbound New Appointment**.
    3. Create a flow using the Inbound New Appointment template. To create a flow, click **Save As** and then enter a name for the flow label.
    4. Save your changes.
    5. Activate the flow.
2. Add the cloned flow to your Experience Cloud portal.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. Next to your Experience Cloud portal, click **Builder**.
    3. At the top-left corner of the builder, open the **Pages** menu.
    4. In the search bar, enter New Appointment and then click **New Appointment**.
    5. On the New Appointment page, click the **Flow Component**.
    6. In the Flow dialog, from the **Flow** dropdown, select the name of the inbound appointment flow that you cloned and activated earlier.
    7. Preview and publish your changes.