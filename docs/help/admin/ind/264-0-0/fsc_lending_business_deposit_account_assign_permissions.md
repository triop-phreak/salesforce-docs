---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ef19212353605451723440a6383bb8c8ecdc75856fc5f62dbac73f9c572daa4
title: Assign Business Deposit Account Intake Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 815f2ab3f50b5cab9a2abedf52e7c7271ad49059fa776a9c1ca7d49bfb31dc41
description: Assign the Digital Lending permission set to all users who need access to Business Deposit Account Intake. For admin access, clone the Digital Lending permission set and enable the Digital Lending Admin User system permission.
products:
  - Financial Services
release: "264"
---
# Assign Business Deposit Account Intake Permissions

Assign the Digital Lending permission set to all users who need access to Business Deposit Account Intake. For admin access, clone the Digital Lending permission set and enable the Digital Lending Admin User system permission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Lightning Experience</strong></p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d240873e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d240873e71 ">To set up Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d240873e71 ">Digital Lending permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
2. Add the **Digital Lending** permission set to your user.
3. For admin access, from Setup, in the Quick Find box, enter Permission Sets, and then clone the Digital Lending permission set added in the previous step.
4. On the cloned permission set, go to **System Permissions** and enable **Digital Lending Admin User**. Assign this permission set to your admin user.

Users assigned the permission sets can now access the Business Deposit Account Intake features associated with their roles.

Assign the following permission sets based on the features your users need.

 
| Permission Set | Description |
| --- | --- |
| Rule Engine Runtime | Running business rules and decision logic in the intake flow |
| Context Service Runtime | Accessing context-aware data during the intake process |
| Salesforce Pricing Run Time User | Generate and show product offers and rates |
| Omnistudio User | Running OmniScripts and FlexCards in the intake flow |
| Product Discovery User | Browsing and selecting business deposit account products |
| Digital Lending Edit Read-Only Party Related Records | Editing party-related records such as Party Profile and Party Income |
| Product Catalog Management Viewer | Viewing the product catalog for offer configuration |
| Stage Management User | Tracking and transitioning application stages during intake |