---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9002b9abda371aaca24db93e53df62fe6975e507f5e31978d0b7abc64b899bf2
title: Reset Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_setup_reset.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_setup_reset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74836124c3bc969fdfd042c5c5eec926f4806d0db031e587455cfc072e2b20fc
description: Reset the feature to change the email and calendar service that you use with Einstein Activity Capture or the authentication method used in the connection. To use Einstein Activity Capture after a reset, complete the setup process again.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Reset Einstein Activity Capture

Reset the feature to change the email and calendar service that you use with Einstein Activity Capture or the authentication method used in the connection. To use Einstein Activity Capture after a reset, complete the setup process again.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163819e135">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163819e135 ">To reset Einstein Activity Capture:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163819e135 ">Customize Application or Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163819e135 ">To view the Einstein Activity Capture setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163819e135 ">
              <p>View Setup and Configurations </p>
              <p>and</p>
              <p style="margin-bottom:0;">Customize Application or Modify All
                Data</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Einstein Activity Capture in the Quick Find box, and then select **Settings**.
2. From the dropdown next to the connection method, select **Reset Einstein Activity Capture**.
    
    ![Einstein Activity Capture reset](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/aac/aac_reset.png)

When you reset Einstein Activity Capture, your selected email and calendar service is removed. Your configurations and settings are deleted. Contacts and events stop syncing for all users. User-level connections remain and continue to be used for capturing emails, events, and contacts. To use Einstein Activity Capture after a reset, follow the setup process as if it were your first time using it.

Resetting Einstein Activity Capture doesn't delete previously captured data. All emails, activities, contacts, and event records captured before the reset are retained. If Sync Email as Salesforce Activity isn't enabled, Salesforce deletes data only when it exceeds the retention period or through explicit delete requests (for example, for GDPR compliance). If Sync Email as Salesforce Activity is enabled, new emails stop syncing when your org reaches the storage limit.

If your Einstein Activity Capture connection uses global authorization and you plan to move to Momentum, reset and turn off Einstein Activity Capture before you turn on Momentum. See [Reset and Turn Off Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.mci_eac_usage.htm&release=264.0.0&type=5 "If you set up Einstein Activity Capture with global authorization, reset and turn it off before you turn on Momentum. Momentum and Einstein Activity Capture can run in the same org only when your Google Workspace or Microsoft 365 account connects to Salesforce through user authorization.").

#### See Also

- [Set Up Einstein Activity Capture for Your Team](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&release=264.0.0&type=5 "Get your sales reps up and running with Einstein Activity Capture. Give users access to Einstein Activity Capture. Connect your company’s email and calendar application to Salesforce, and create a configuration that controls how data moves between applications. Define settings such as which data to exclude and how activities are shared. When you’re done configuring Einstein Activity Capture, your users have some setup to do, too.")