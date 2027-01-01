---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91b07cf3b2f90a697abb14ba953c90ded660c91fe954067abcb3514b20b3de77
title: Assign Users the Permission Set to Work with Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_omnistudio_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_omnistudio_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 159b7e04e9168d232b911a199b4703e25d7f03e4ade200c551dba8e88d3282c3
description: The Omnistudio package adds two permission sets in the org. The Omnistudio Admin permission set provides users the Read, Create, Edit, and Delete access to Omnistudio objects. The Omnistudio User permission set provides Read access to Omnistudio objects. Marketing managers and admins need the OmniStudio Admin permission set to design and deploy referral promotion widgets.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Assign Users the Permission Set to Work with Omnistudio

The Omnistudio package adds two permission sets in the org. The Omnistudio Admin permission set provides users the Read, Create, Edit, and Delete access to Omnistudio objects. The Omnistudio User permission set provides Read access to Omnistudio objects. Marketing managers and admins need the OmniStudio Admin permission set to design and deploy referral promotion widgets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing and Omnistudio</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10332e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10332e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10332e72 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **OmniStudio Admin** | **Manage Assignments** | **Add Assignments**.
3. Select the user records of the Referral Marketing admin and of the marketing managers who create referral programs.
4. Click **Assign**.

To provide users access to view referral promotion widgets in the Flexcard Designer, assign the users the OmniStudio User permission set.

#### See Also

- [_Salesforce Help_: OmniStudio Permission Sets Licenses](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses.htm&language=en_US)