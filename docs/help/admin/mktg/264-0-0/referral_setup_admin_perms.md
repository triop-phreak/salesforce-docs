---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5955e5293d09eee84bb649db7ac78c1d208069b354087504e96c1d0dd63e1486
title: Assign Permission Sets to Administer Referral Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_admin_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_admin_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08c62cc67aae0256f95488c80843d0915b5c3bcb63c036e887a38a27e3c7a83a
description: Assign admins the permission sets that they require to administer Referral Marketing in the org and to complete the setup tasks.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Assign Permission Sets to Administer Referral Marketing

Assign admins the permission sets that they require to administer Referral Marketing in the org and to complete the setup tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3239e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3239e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3239e72 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Here are the permission sets that admins need:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3239e120">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3239e123">Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3239e126">Business Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d3239e120 ">Referral Marketing</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d3239e123 ">Provides users access to the Referral Marketing app.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d3239e126 ">Admins can go to the Referral Marketing app and view records in the app.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d3239e120 ">
              <p>CRM Analytics Plus Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CRM Analytics Admin</p>
            </td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d3239e123 ">Provides users access to administer CRM Analytics.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d3239e126 ">Admins can enable CRM Analytics in the org.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d3239e120 ">Loyalty Analytics Admin</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d3239e123 ">Provides users access to the Referral Marketing Analytics app template.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d3239e126 ">Admins can create an analytics app by using the Referral Marketing Analytics app
              template.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d3239e120 ">OmniStudio Admin</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d3239e123 ">Provides users Create, Read, Update, and Edit access to OmniStudio objects.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d3239e126 ">Admins can deploy OmniStudio flexcards on Experience Cloud sites and external
              websites.</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Open the user record of the Referral Marketing administrator.
3. Click **Permission Set Assignments** | **Edit Assignments**.
4. Move these permission sets to the Enabled Permission Sets list:
    - Referral Marketing
    - CRM Analytics Plus Admin
    - Loyalty Analytics Admin
    - OmniStudio Admin
5. Save your changes.

With Referral Marketing, tools like Data Processing Engine, Batch Management, and Decision Table are also added to your org. You can also assign admins the permission sets or system permissions to administer and work with Data Processing Engine, Batch Management, and Decision Tables.

#### See Also

- [_Salesforce Help_: Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&language=en_US)