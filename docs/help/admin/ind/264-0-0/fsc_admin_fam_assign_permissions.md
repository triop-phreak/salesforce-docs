---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddb30f13b158bc159c451198b21428a6742d8aa5f370f91bd1056672c4ee4632
title: Assign Permissions for Financial Account Management Standard Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fam_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fam_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce02855385d6d16019807e06856544c09767cb44873419d7d4f4a93a4430ebd5
description: Give users access to the Financial Account and related standard objects by assigning permission sets.
products:
  - Financial Services
release: "264"
---
# Assign Permissions for Financial Account Management Standard Objects

Give users access to the Financial Account and related standard objects by assigning permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d175296e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175296e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175296e69 ">
              <p>Assign Permission
                Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click a user’s name.
3. Under Permission Set Assignments, click **Edit Assignments**, and add these permission sets:
    - Industry Service Excellence OR Industry Sales Excellence
    - OmniStudio User
    - OmniStudio Admin
    - Financial Services Cloud Extension OR FSC Foundation OR FSC Service OR FSC Sales
    - Financial Services For Customer Community OR Financial Services For Customer Community Plus OR Financial Services For Customer Community Login OR Financial Services For Customer Community Plus Login OR Financial Services For Partner Community OR Financial Services For Partner Community Login
4. Save your changes.