---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b36a0a573ec6ff9e2756a366702e8610a4a308e21f13d5b0b3210ab3f39f4a4a
title: Customize the Financial Account Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fa_customize_fa_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fa_customize_fa_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7285b7be146f597d715d9c979ed7a804d88acf85d2967d1f4c106e7a8614f4e
description: Add the Source System ID field to the Financial Account page layout. This field shows the ID of the financial account in the core banking system. The ID determines which account to pull data from in the core banking system.
products:
  - Financial Services
release: "264"
---
# Customize the Financial Account Page Layout

Add the Source System ID field to the Financial Account page layout. This field shows the ID of the financial account in the core banking system. The ID determines which account to pull data from in the core banking system.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d356084e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d356084e69 ">To use Get Financial Account Details and Get Financial Account Transactions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d356084e69 ">
              <p style="margin-bottom:0;" dir="ltr">Financial Services Cloud Extension OR Financial Services Cloud Foundations OR
                FSC Sales OR FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d356084e69 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d356084e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The Financial Services Cloud managed package must be installed in Salesforce before you can complete these steps.

1. In Setup click **Object Manager**.
2. In the search box, enter Financial Account and select **Financial Account (Banking) Layout**.
3. Click **Page Layouts**.
4. In the Quick Find box, enter Source System ID.
5. Drag the **Source System ID** field to the Information pane.
    
    ![Financial Account source system ID field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_financial_account_sourcesystemid.png)
6. Save your changes.
7. Complete steps 2 through 6 for other Financial Account page layouts where you’re viewing real-time account and financial account information using the FSCFinancialAccountsSummary, FSCFinancialAccountDetails, and FSCFinancialAccountTransactionDetails components.

#### See Also

- [View a Summary of Your Financial Account Details](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_view_financial_accounts_details.htm&release=264.0.0&type=5 "View financial accounts, transactions, and record alerts associated with the financial accounts on an account record page.")
- [Customize Lightning Pages to View Financial Accounts and Transactions](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_customize_lightning_experience.htm&release=264.0.0&type=5 "Stay on top of your client’s financial account details and transaction details by adding three components to record pages.")