---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f958fe87d5faa97a2e007f01a565a86f067a33e1a7512e30907a0f5c98a71e94
title: Configure Einstein Activity Capture for Partner Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eac_configure_eac_for_partner_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eac_configure_eac_for_partner_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7d284e316c89143319327bdd817d51e7c34ec1e809167f14fdeae183faf192f
description: Configure Einstein Activity Capture so partner portal users can connect their external calendars for appointment scheduling.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Configure Einstein Activity Capture for Partner Portal Users

Configure Einstein Activity Capture so partner portal users can connect their external calendars for appointment scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong> with PartnerEAC add-on license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with PartnerEAC add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159445e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159445e86 ">To create or edit an Einstein Activity Capture configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159445e86 ">View Setup and Configurations, Customize Application, and Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159445e86 ">To view the Einstein Activity Capture setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159445e86 ">
              <p>View Setup and Configurations and Manage Lightning Sync </p>
              <p>and </p>
              <p style="margin-bottom:0;">Customize
                Application or Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Einstein Activity Capture in the Quick Find box, and then select **Settings**.
    
    If you're setting up Einstein Activity Capture for the first time, select Microsoft Office 365 or Google G Suite as the email service provider and then select user-level authentication as part of the configuration.
2. From the Configuration tab, click **New Configuration**.
3. Give the configuration a name and description.
4. Select **External Partner Users** as the User Type.
5. Add users and profiles to the configuration, and then click **Next**.
    
    To add users to a configuration, make sure that you first [assign users to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.eac_access_to_partner_users.htm&type=5&language=en_US).
6. Click **Save**.

#### See Also

- [Give Partner Portal Users Access to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.eac_access_to_partner_users.htm&release=264.0.0&type=5 "To ensure that partner users can securely connect their external calendars and prevent access issues, assign them the right permission set.")
- [Configure Einstein Activity Capture for Partner Portal Users](https://help.salesforce.com/s/articleView?id=sales.eac_configure_eac_for_partner_users.htm&release=264.0.0&type=5 "Configure Einstein Activity Capture so partner portal users can connect their external calendars for appointment scheduling.")
- [Setup Considerations for Einstein Activity Capture for Partner Portal Users](https://help.salesforce.com/s/articleView?id=sales.eac_considerations_for_partner_users.htm&release=264.0.0&type=5 "Before setting up Einstein Activity Capture for partner users, review requirements, limitations, and other information about how it works.")
- [Calendar Sync for Partners](https://help.salesforce.com/s/articleView?id=xcloud.pc_calendar_sync_partners.htm&type=5&language=en_US)