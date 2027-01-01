---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fc78cfb20cb303725c999aae5b3e978f92c290bbbecef3e73e5dde5c4587c6d
title: View Financial Account and Transaction Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fa_view_financial_account_transaction_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fa_view_financial_account_transaction_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7d331d8011ff69471b939ac127682af90c5c477a40bab6f61dfe545155f6f27
description: View financial account details and financial account transaction details associated with financial accounts on the FSCFinancialAccountDetails and FSCFinancialAccountTransactionDetails cards.
products:
  - Financial Services
release: "264"
---
# View Financial Account and Transaction Details

View financial account details and financial account transaction details associated with financial accounts on the FSCFinancialAccountDetails and FSCFinancialAccountTransactionDetails cards.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d364960e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d364960e69 ">To view financial account and financial account transaction details by using the
              standard financial account and related objects from the Financial Account Management
              Standard Objects data model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d364960e69 ">
              <p>Industry Service Excellence OR Industry Sales Excellence</p>
              <p>AND</p>
              <p>OmniStudio
                Admin OR OmniStudio User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR Financial Services Cloud
                Foundation OR FSC Service OR FSC Sales</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d364960e69 ">To view financial account and financial account transaction details by using the
              financial account and related objects from the <span>Financial Services Cloud</span> managed
              package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d364960e69 ">
              <p dir="ltr">Financial Services Cloud Extension OR Financial Services Cloud Foundation OR
                FSC Sales OR FSC Service</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">OmniStudio User OR OmniStudio Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Enable the OmniStudio Metadata setting. For more information, see [Enable OmniStudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&type=5&language=en_US).
- Disable the OmniStudio Managed Package Runtime setting. For more information, see [Disable Managed Package Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&type=5&language=en_US).
- Preview and load all the child FlexCards of FSCFinancialAccountDetails and FSCFinancialAccountTransactionDetails FlexCards in the FlexCard designer. This is a one-time activity in your Salesforce org.
    
    For example, the FSCFinancialAccountDetails FlexCard contains FSCAutoLoanDetails child FlexCard. The FSCAutoLoanDetails contains FSCAutoLoanBasicDetails, FSCAutoloanSummary, and FSCStatementInformation child FlexCards. Preview and load all these child FlexCards to create Lightning Web Components, and then load the parent FlexCard.

1. From the App Launcher, select the retail banking app.
    - If you’ve enabled the Financial Account Management Standard Objects setting, select **Retail Banking**.
    - If you’re using the financial account information from the Financial Services Cloud managed package, select **Retail Banking Console**.
2. From the app menu, click **Financial Accounts**.
3. Click the financial account whose details you want to view.
    
    The FSCFinancialAccountDetails card shows the details for the selected financial account.
    
    ![FSC Financial Account Details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_account_details.png)
4. View the transaction details for the selected financial account.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important The FSCFinancialAccountTransactionDetails and FSCFinancialAccountsSummary flexcards show transaction details only when a transaction includes both the description and transaction type.
    
    1. On the card, get a quick view of recent transactions, description, date, and the amount of the transaction.
        
        ![FSC Financial Account Transaction Details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_transaction_details.png)
    2. To view specific details of a transaction, search for the transaction using these filtering criteria:
        
        - Transaction Type
        - Transaction description
        - Transaction Date Range (Start Date, End Date)
        - Transaction Amount Range (Min Amount, Max Amount)
            
            ![FSC Financial Account Transaction search](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_transaction_details_search.png)