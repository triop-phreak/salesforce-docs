---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea21ad57fedd39f407375ab87e84f0af8ece12957afc0bf590bae4658337cee7
title: View a Summary of Your Financial Account Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fa_view_financial_accounts_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fa_view_financial_accounts_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb14a3d6b01c77f4e5108d00309142cd32c1de187985fe3c5661ff4701d69dec
description: View financial accounts, transactions, and record alerts associated with the financial accounts on an account record page.
products:
  - Financial Services
release: "264"
---
# View a Summary of Your Financial Account Details

View financial accounts, transactions, and record alerts associated with the financial accounts on an account record page.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134660e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134660e69 ">To view financial account details by using the standard financial account and related
              objects from the Financial Account Management Standard Objects data model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134660e69 ">
              <p>Industry Service Excellence OR Industry Sales Excellence</p>
              <p>AND</p>
              <p>OmniStudio
                Admin OR OmniStudio User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC
                Foundation OR FSC Service OR FSC Sales</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134660e69 ">To view financial account details by using the financial account and related objects
              from the <span>Financial Services Cloud</span> managed package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134660e69 ">
              <p dir="ltr">Financial Services Cloud Extension OR Financial Services Cloud Foundation OR
                FSC Sales OR FSC Service</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">OmniStudio User OR OmniStudio Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, select the retail banking app.
    - If you’ve enabled the Financial Account Management Standard Objects setting, then select **Retail Banking**.
    - If you’re using the financial account information from the Financial Services Cloud managed package, select **Retail Banking Console**.
2. From the app menu, click **Accounts**.
3. Click the account whose financial account details you want to view.
    
    The FSCFinancialAccountsSummary card shows the financial account details.
    
    ![FSC Financial Account Summary Card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_summary_card.png)