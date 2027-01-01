---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82973269a418a79bde85c15bcf01ff07e2ccee07614c47e424122c6eeda712ca
title: Assign Permissions for Account and Party Relationship Group Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_income_expenses_assign_permissions_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_income_expenses_assign_permissions_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 128443131914c677a834d8e11e84f37c64a1b9fc37b10117fb63d7392677bcd1
description: Confirm that users have access to Account and Party Relationship Group objects.
products:
  - Financial Services
release: "264"
---
# Assign Permissions for Account and Party Relationship Group Objects

Confirm that users have access to Account and Party Relationship Group objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d351949e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d351949e63 ">To use Income and Expenses for <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d351949e63 ">
              <p>Financial Services Cloud Extension</p>
              <p>AND</p>
              <p>OmniStudio Users </p>
              <p>OR </p>
              <p style="margin-bottom:0;">OmniStudio Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click **Edit** for the profile that you want to edit.
3. In the Custom Tab Settings, select the tab visibility for the objects that you use:
    - Account
    - Party Relationship Group
    - PartyIncome
    - PartyExpense
4. Under Standard Object Permissions, select the access levels that you use for the Account and Party Relationship Group objects:
    - Read
    - Create
    - Edit
    - Delete
    - View All Records
    - Modify All Records
5. Save your changes.

#### See Also

- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)