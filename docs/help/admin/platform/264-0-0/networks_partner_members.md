---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 908ee65c39e72a570f9bd47f5da4d9b21a0b08692042e138329443c0376cb230
title: Allow External Users to Manage Partner Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_partner_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_partner_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c98548e692dc5911456f2d9a20337fcd97060b2823aa94a43c23f14e4137dfd4
description: In addition to administrators and internal users, partner users with the Delegated External User Administrator permission can activate, deactivate, create, and edit members. They can also reset member passwords.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Allow External Users to Manage Partner Members

In addition to administrators and internal users, partner users with the Delegated External User Administrator permission can activate, deactivate, create, and edit members. They can also reset member passwords.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13480e72">Admin Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Admin Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13480e72 ">To manage external users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13480e72 ">Manage External Users</td>

          </tr>
          <tr class="">
            <td data-label="Admin Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13480e72 ">To create, edit, and delete profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13480e72 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

To allow partner users with the Delegated External User Administrator permission to manage other members, add the **Members** related list to Accounts page layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note To simplify the member creation process, configure a light user creation form for the delegated administrator to use. Go to **Setup** | **Object Manager** | **User** | **Member Page Layouts** to customize which fields are included on the Member page. You can remove Language and Locale Settings and Chatter from the form. Values for removed fields default to the settings of the delegated administrator. If your delegated admin is entering values other than their own in the Locale and Language and Chatter settings, leave them on the form.

1. Select the icon of the account that you’re managing, and select **Account Management**.
2. From Account Management, select the **Members** tab to access a list of site members.
    
    ![Members tab in Account Management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/account_management_members.png)
3. To reset a members password or manage their permission sets, select an option from the dropdown arrow on the member’s row.
    
    ![Reset password and permissions dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/account_management_reset_pw.png)
4. To activate or deactivate a member, select or deselect the box in the Active column.
5. To add a member to an account, click **Add Member**.
    
    ![Add member button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/account_management_add_member.png)