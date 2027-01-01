---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc41ea3ff86c2d8fc103ae232f43d268a63fd9b2d1e91fb12a1caa85cd6da989
title: Turn on Waitlist Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_waitlist_management_enable_waitlist_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_enable_waitlist_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a97631f43571367addec091655c5274c6f7950915a361fdabb20baae4e404bd5
description: Turn on Waitlist Management settings to get started with Waitlist Management. Follow the guided steps to share waitlist-related data with authenticated users and create appointment category, visit type, and waitlist records. Waitlist Management is enabled by default and is available for use in any org where Health Cloud is enabled.
products:
  - Health
release: "264"
---
# Turn on Waitlist Management

Turn on Waitlist Management settings to get started with Waitlist Management. Follow the guided steps to share waitlist-related data with authenticated users and create appointment category, visit type, and waitlist records. Waitlist Management is enabled by default and is available for use in any org where Health Cloud is enabled.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d154878e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154878e66 ">To use Health Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154878e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

Set up a page on your Experience Cloud site and add a flow for patients to accept or decline appointment invitations. From Flow Builder, configure and activate record-triggered flows that send automated invitations to patients and handle expired invitations.

1. From Setup, use the Quick Find box to find and select **Waitlist Management**.
2. Turn on **Waitlist Management**. The page shows the steps to set up the feature. This setting also makes the Patient Waitlist flow templates available in Flow Builder.
3. Click **Set Parameters**.
4. In Buffer Time, set the minimum number of hours before an appointment that opens up is offered to a waitlist participant. Setting a buffer time avoids sending invitations to patients who won’t have enough time to confirm the appointment. For example, if the buffer time is four hours and an appointment becomes available two hours in advance, the appointment isn’t offered to a waitlist participant. Instead, the appointment becomes available to anyone who's searching for an appointment.
5. Save your changes.
6. Follow the remaining guided steps to configure Waitlist Management.