---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69362405a96284c2511c22602444ec1e70c96e6e5bc644d965821da348cc0a95
title: Delegate Account Management to an External User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_account_management_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_account_management_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f65d1594bc0dd38be3535596276a62971df5dd5e74b1a717652f8aa3c26116c
description: Give external users the power to manage account members and account brand information. Administrators, internal users, and partner users with the Delegated External User Administrator permission can create and edit a member, reset a member’s password, and activate or deactivate a member. They can also upload brand logos and save company information for co-branded email templates to partner users, and create marketing campaigns, deal notifications, and websites.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Delegate Account Management to an External User

Give external users the power to manage account members and account brand information. Administrators, internal users, and partner users with the Delegated External User Administrator permission can create and edit a member, reset a member’s password, and activate or deactivate a member. They can also upload brand logos and save company information for co-branded email templates to partner users, and create marketing campaigns, deal notifications, and websites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8184e66">Admin Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Admin Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8184e66 ">To manage external users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8184e66 ">Manage External Users</td>

          </tr>
          <tr class="">
            <td data-label="Admin Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8184e66 ">To create, edit, and delete profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8184e66 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="Admin Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8184e66 ">To administer other members of the same site, as an external user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8184e66 ">Delegated External User Administrator</td>

          </tr>
        </tbody>
      </table>

To allow external users with Delegated External User Administrator permission to access member and brand information, add the **Account Brand** and **Members** related lists to the Accounts detail page.

Select the icon of the account that you’re managing, and select **Account Management**.

![Account Management dropdown from profile menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/account_management_dropdown.png)

- **[Allow External Users to Manage Partner Members](https://help.salesforce.com/s/articleView?id=platform.networks_partner_members.htm&release=264.0.0&type=5)**  
    In addition to administrators and internal users, partner users with the Delegated External User Administrator permission can activate, deactivate, create, and edit members. They can also reset member passwords.
- **[Allow External Users to Manage Partner Brands](https://help.salesforce.com/s/articleView?id=platform.networks_partner_branding.htm&release=264.0.0&type=5)**  
    In addition to administrators and internal users, partner users with the Delegated External User Administrator permission can update and access partner brand information. They can also create co-branded emails, marketing campaigns, websites, and apps for channel sales from information uploaded to the Branding tab.