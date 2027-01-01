---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4e2e0a6831fa36661fb4afdf251db535f7027f992095821da286d4600f6e5d6
title: Assign Retail Deposit Account Origination Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_deposit_account_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2f4ea2736329e53520bc3115748ce52ed43da83be5c9cda5113ecae945f94a8
description: Assign the Digital Lending permission set to all users who need access to Retail Deposit Account Origination. For admin access, clone the Digital Lending permission set and enable the Digital Lending Admin User system permission.
products:
  - Financial Services
release: "264"
---
# Assign Retail Deposit Account Origination Permissions

Assign the Digital Lending permission set to all users who need access to Retail Deposit Account Origination. For admin access, clone the Digital Lending permission set and enable the Digital Lending Admin User system permission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73967e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73967e71 ">To set up Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73967e71 ">Digital Lending permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
2. Add the **Digital Lending** permission set to your user.
3. For admin access, from Setup, in the Quick Find box, enter Permission Sets, and then clone the Digital Lending permission set added in the previous step.
4. On the cloned permission set, go to **System Permissions** and enable **Digital Lending Admin User**. Assign this permission set to your admin user.

Assign the following permission sets based on the features your users need.

 
| Permission Set | Description |
| --- | --- |
| Rule Engine Runtime | Running business rules and decision logic in the origination flow |
| Context Service Runtime | Accessing context-aware data during the intake process |
| Salesforce Pricing Run Time User | Generate and show product offers and interest rates |
| Omnistudio User | Running Omniscripts and Flexcards in the intake flow |
| Digital Lending Edit Read-Only Party Related Records | Editing party-related records such as Party Profile and Party Income |
| Product Catalog Management Viewer | Viewing the product catalog for offer configuration |
| Stage Management User | Tracking and transitioning application stages during origination |