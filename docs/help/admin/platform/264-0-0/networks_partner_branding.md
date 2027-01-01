---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25c2826ecb199c2da65532ae36a7b7eefb43d0fc06628f2f336ce6dd176e02ad
title: Allow External Users to Manage Partner Brands
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_partner_branding.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_partner_branding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7608d9d16fc35f8e7048a34de1d140f484de9f59493ef841a062701cece151d
description: In addition to administrators and internal users, partner users with the Delegated External User Administrator permission can update and access partner brand information. They can also create co-branded emails, marketing campaigns, websites, and apps for channel sales from information uploaded to the Branding tab.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Allow External Users to Manage Partner Brands

In addition to administrators and internal users, partner users with the Delegated External User Administrator permission can update and access partner brand information. They can also create co-branded emails, marketing campaigns, websites, and apps for channel sales from information uploaded to the Branding tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9561e53">Admin Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Admin Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9561e53 ">To manage external users:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9561e53 ">Manage External Users</td>
          </tr>
          <tr class="">
            <td data-label="Admin Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9561e53 ">To create, edit, and delete profiles:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9561e53 ">Manage Profiles and Permission Sets</td>
          </tr>
        </tbody>
      </table>

To allow partner users with the Delegated External User Administrator permission to manage brands, add the **Account Brand** related list to the Accounts page layout.

1. Select the icon of the account that you’re managing, and select **Account Management**.
2. To access the Account Brand Detail page, select the **Branding** tab.
    
    ![Account Management Branding tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/account_management_branding.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note When you merge accounts with brands, the brand information associated with the primary account is retained. Brand information associated with the secondary account is moved to the Recycle Bin, even if there isn’t brand information for the primary account.
3. To add account brand details, click **New**.
4. To update Account Brand details, click **Edit**.
5. To create co-branded emails or templates using information from the Account Brand page, use the merge fields under Sender Brand. These merge fields pull information directly from the Account Brand page. Users must have access to Account Brand to use the Account Brand merge fields, otherwise the merge fields are unresolved.