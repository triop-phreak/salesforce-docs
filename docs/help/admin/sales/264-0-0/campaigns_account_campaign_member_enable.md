---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0702b573bf8189da9faa6cb9cf68573850af8574c8af82d7ca0765eb46dfa3a
title: Enable Accounts as Campaign Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_account_campaign_member_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_account_campaign_member_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dcb8e18756e8cdb4815052a4fd3430783e728bba55c1a35e5807940612deb68
description: To let users include accounts in campaign member lists and reports, turn on the feature and update page layouts.
products:
  - Sales Cloud
release: "264"
---
# Enable Accounts as Campaign Members

To let users include accounts in campaign member lists and reports, turn on the feature and update page layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28576e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28576e73 ">To enable Accounts as Campaign Members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28576e73 ">
              <p>Modify All Data </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28576e73 ">To add or edit accounts as campaign members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28576e73 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in User Detail</p>
              <p>AND</p>
              <p> Edit
                and Read on campaign </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Read on account</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Accounts, and then select **Accounts as Campaign Members**.
2. Enable the feature and save your change,
3. Add the Campaign History related list to Account page layouts.
4. To view accounts as campaign members in a custom report type, select the Campaign object as primary and the Account object as secondary.

When you enable Accounts as Campaign Members, a new standard report, Campaigns with Accounts, becomes available. The Add to Campaign button also appears on any report that uses Account as the primary object.