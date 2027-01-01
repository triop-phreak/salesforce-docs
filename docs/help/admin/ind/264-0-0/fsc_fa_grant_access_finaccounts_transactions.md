---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7daf6db214e0387883add0b49dd76caca02067cd68f468c1f327e23f7117297
title: Assign Permissions for Financial Account and Related Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fa_grant_access_finaccounts_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fa_grant_access_finaccounts_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e765b7330617a3a547257a1d5cd5ec7e30ca9361c2a4296c4661f9c796c50c7
description: Make sure that your users have access to Financial Account and related objects. You can assign access to Advisor, Personal Banker, or custom profiles.
products:
  - Financial Services
release: "264"
---
# Assign Permissions for Financial Account and Related Objects

Make sure that your users have access to Financial Account and related objects. You can assign access to Advisor, Personal Banker, or custom profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133274e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133274e69 ">To edit object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133274e69 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click **Edit** for the profile that you want to edit.
3. Select tab settings for Financial Account and related objects.
    - If you want to use financial account information from the Financial Account Management Standard Objects data model, then in the Standard Tab Settings, select tab visibility for **Financial Accounts** and **Record Alerts** objects.
    - If you want to use financial account information from the Financial Services Cloud managed package, then in the Custom Tab Settings, select tab visibility for **Financial Accounts** and **Financial Account Transactions** objects.
4. Assign object permissions for Financial Account and related objects.
    - If you want to use financial account information from the Financial Account Management Standard Objects data model, then in the Standard Object Permissions, give users Read, Create, Edit, Delete, View All Records, and Modify All Records permissions to **Financial Accounts**, **Financial Account Addresses**, **Financial Account Balances**, **Financial Account Parties**, **Financial Account Transactions**, and **Record Alerts** objects.
    - If you want to use financial account information from the Financial Services Cloud managed package, then in the Custom Object Permissions, give users Read, Create, Edit, and Delete permissions to **Financial Accounts**, **Financial Account Roles**, and **Financial Account Transactions** objects.
5. Save your changes.