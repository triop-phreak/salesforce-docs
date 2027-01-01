---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36282034b71bf6536ad8a1e23c543c1a1761e1c39e262bc8c5bee8b90bf4a3c7
title: Set Visualforce Page Security from Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_profiles_visualforce_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_profiles_visualforce_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9dd1155d87a9f0c33bceb23840625bd3b57994ccc0117872a8f41eb958b345c
description: Set Visualforce security directly from a profile to give that profile’s users access to the specified Visualforce page.
products:
  - Salesforce Platform
release: "264"
---
# Set Visualforce Page Security from Profiles

Set Visualforce security directly from a profile to give that profile’s users access to the specified Visualforce page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10041e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10041e82 ">To set Visualforce page security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10041e82 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Profiles in the Quick Find box, then select **Profiles**.
2. Click the name of the profile you want to modify.
3. Go to the Visualforce Page Access page or related list and click **Edit**.
4. Select the Visualforce pages that you want to enable from the Available Visualforce Pages list and click **Add**. You can also select the Visualforce pages that you want disabled from the Enabled Visualforce Pages list and click **Remove**.
5. Click **Save**.