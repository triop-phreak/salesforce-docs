---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ddc0f035b67ab6a585f0e019a9880774f959df92aa76a1148908ace87643324
title: Set Up Access to Financial Services Cloud Standard Objects for Integration Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fam_integration_user_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fam_integration_user_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c658a75cd47d9634256eb39598a2d7a0e3c56739dfb7fa86a2b861f05365d06
description: Move data from external systems directly into Financial Account and related Financial Services Cloud objects via API without assigning additional Financial Services Cloud licenses to your integration user. Update the integration user's permission set license to grant the required object permissions.
products:
  - Financial Services
release: "264"
---
# Set Up Access to Financial Services Cloud Standard Objects for Integration Users

Move data from external systems directly into Financial Account and related Financial Services Cloud objects via API without assigning additional Financial Services Cloud licenses to your integration user. Update the integration user's permission set license to grant the required object permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d291445e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d291445e81 ">To edit permission set licenses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d291445e81 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

The integration user must have the Salesforce API Integration permission set license assigned. If a user with this license doesn't exist, create one before you start.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Open the permission set assigned to your integration user.
3. Click **System Permissions**, and then click **Edit**.
4. Select **Manage Financial Services Standard Objects via Integration User**, and save your changes.
5. Click **Object Settings**.
6. Click the Financial Services Cloud object that you want the integration user to access.
7. Click **Edit**, enable the Read, Create, Edit, Delete, View All, and View All Fields permissions that the integration user requires, and save your changes.
8. Repeat steps 6 and 7 for each object that the integration user needs access.

Your integration user can read and update Financial Account and related Financial Services Cloud data through the API.