---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fef73f97c626b26f81d9d2c721101e38d39b7d73409571280b3446e23847bd5
title: Add Connected Accounts to Your Partner Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_add_connected_accounts_partner_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_add_connected_accounts_partner_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8635c49115ab45b0feb46c5fc8d24b767f0a7a45e3e63d9ff56086a5ab6a7b34
description: Add the Connected Accounts component so that partner users can authorize Google or Microsoft accounts for Einstein Activity Capture calendar sync.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Add Connected Accounts to Your Partner Experience Cloud Site

Add the Connected Accounts component so that partner users can authorize Google or Microsoft accounts for Einstein Activity Capture calendar sync.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d4183e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4183e69 ">To add Connected Accounts to a partner Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4183e69 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Create and activate an Einstein Activity Capture configuration for external partner users.

Add the Connected Accounts component to an authenticated page that partner users can access. Partner users use the component to authorize their own external accounts.

1. From Setup, open **All Sites**.
2. Open Experience Builder for the partner site.
3. Open the page where partner users manage their calendar connection.
4. Drag the **Connected Accounts** component onto the page.
5. Configure the component properties and page visibility for authenticated partner users.
6. Publish the site.