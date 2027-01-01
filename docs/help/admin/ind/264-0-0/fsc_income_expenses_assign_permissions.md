---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef9aeccad7b844a320a1d9c9b907ce06a1ab4d7f2b5cd2305364d7849e11e371
title: Assign Permissions to View Cash Flow FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_income_expenses_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_income_expenses_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff86eaf8b4ca42bf4c4fa50aa0e73cc365a03c5dced097df46cec3c40cbb34e9
description: Use OmniStudio to create a customized experience for creating, editing, and deleting income and expenses for your clients. Provide OmniStudio access to users to create and run OmniScripts, FlexCards, and Integration Procedures when they view and interact with Cash Flow FlexCards.
products:
  - Financial Services
release: "264"
---
# Assign Permissions to View Cash Flow FlexCards

Use OmniStudio to create a customized experience for creating, editing, and deleting income and expenses for your clients. Provide OmniStudio access to users to create and run OmniScripts, FlexCards, and Integration Procedures when they view and interact with Cash Flow FlexCards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d370577e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d370577e63 ">To use Income and Expenses for <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d370577e63 ">
              <p>Financial Services Cloud Extension</p>
              <p>AND</p>
              <p>OmniStudio Users </p>
              <p>OR </p>
              <p style="margin-bottom:0;">OmniStudio Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Confirm that OmniStudio Admin or OmniStudio User and Financial Services Cloud Extension permission sets are assigned to users.
3. If a permission set isn't assigned to the user, follow these steps:
    1. In the Permission Set Assignments related list, click **Edit Assignments**.
    2. Add the OmniStudio Admin or OmniStudio User and Financial Services Cloud Extension permission sets to Enabled Permission Sets.
    3. Save your changes.

#### See Also

- [OmniStudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US)