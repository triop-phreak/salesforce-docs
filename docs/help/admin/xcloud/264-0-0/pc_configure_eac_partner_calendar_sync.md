---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1549f0a37a09783bf9feef091ab68472d837e84aebb10c2cbd0bb91d77ca249d
title: Configure Einstein Activity Capture for Partner Calendar Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_configure_eac_partner_calendar_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_configure_eac_partner_calendar_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76fd9b8b7812a6c8f7d26a60d2acabf235d4372f0fc64426c7a19f32a3bc2bb9
description: Create a dedicated configuration so that external partner users can connect their calendars for appointment scheduling.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Configure Einstein Activity Capture for Partner Calendar Sync

Create a dedicated configuration so that external partner users can connect their calendars for appointment scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3546e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3546e69 ">To configure Einstein Activity Capture:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3546e69 ">Partner EAC User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3546e69 ">For partner users to connect external calendars:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3546e69 ">Partner EAC User</td>

          </tr>
        </tbody>
      </table>

Set up the partner Experience Cloud site, and turn on Einstein Activity Capture (EAC). Confirm whether your company uses Google or Microsoft as its email provider. Before you add external partner users to a dedicated EAC configuration, assign them the required permission set.

A dedicated EAC configuration gives external partner users access to connect their calendars for appointment scheduling.

1. From **Setup**, in the **Quick Find** box, enter Einstein Activity Capture, and then select **Settings**.
2. Start the EAC setup.
3. Select your email provider, Google or Microsoft, and complete the provider setup.
    
    Select the user-level provider option.
4. Create an EAC configuration for external partner users.
5. Assign the **Partner EAC User** permission set to each partner user who connects a calendar.
6. Add the partner users to the EAC configuration.
7. Save and activate the configuration.