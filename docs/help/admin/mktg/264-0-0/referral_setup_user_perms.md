---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ea62bff5702c2baeab17198d6f6930b41c26ba2fbc1cc1c4bedae7f9f44e6e3
title: Assign Users the Permission Sets to Work with Referral Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_user_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_user_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e69c98683088c24eac35fccdf363e26e5bba674b3eba47d1bec77f29f8e94e8
description: Assign marketing managers the permission sets that they require to design and run referral programs.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Assign Users the Permission Sets to Work with Referral Marketing

Assign marketing managers the permission sets that they require to design and run referral programs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2888e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2888e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2888e72 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Here are the permission sets that marketing managers need:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2888e120">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2888e123">Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2888e126">Business Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d2888e120 ">Referral Marketing</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d2888e123 ">Access to the Referral Marketing app.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d2888e126 ">Marketing managers can go to the Referral Marketing app and view records in the
              app.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d2888e120 ">
              <p>CRM Analytics Plus User</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CRM Analytics User</p>
            </td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d2888e123 ">Access to view CRM Analytics apps and dashboards.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d2888e126 ">Marketing managers can view dashboards that track the performance of
              referral programs and the programs’ promotions.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d2888e120 ">Loyalty Analytics User</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d2888e123 ">Access to view the app created by using the Referral Marketing Analytics app
              template.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d2888e120 ">OmniStudio User</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d2888e123 ">Read access to OmniStudio objects.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d2888e126 ">Marketing managers can design referral promotion widgets.</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Open the user record of the marketing manager.
3. Click **Permission Set Assignments** | **Edit Assignments**.
4. Move these permission sets to the Enabled Permission Sets list:
    - Referral Marketing
    - CRM Analytics Plus User
    - Loyalty Analytics User
    - OmniStudio User
5. Save your changes.

#### See Also

- [_Salesforce Help_: Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&language=en_US)