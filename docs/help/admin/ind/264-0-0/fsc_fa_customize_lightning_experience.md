---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6472e088bbaf154e97735eb4434ac1d0c55965b13ba094b4d58dd7eceb47dae
title: Customize Lightning Pages to View Financial Accounts and Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fa_customize_lightning_experience.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fa_customize_lightning_experience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7af7b5128783ce59cab8587da24b1e953d0e91eb6849ae4fbb37c03499cdeece
description: Stay on top of your client’s financial account details and transaction details by adding three components to record pages.
products:
  - Financial Services
release: "264"
---
# Customize Lightning Pages to View Financial Accounts and Transactions

Stay on top of your client’s financial account details and transaction details by adding three components to record pages.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d206004e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206004e69 ">To use FSCFinancialAccountsSummary, OmniScript,Omnistudio Data Mappers, FlexCards, and
              Integration Procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206004e69 ">
              <p dir="ltr">Financial Services Cloud Extension OR Financial Services Cloud
                Foundations OR FSC Service</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">OmniStudio User OR OmniStudio Admin permissions set</p>
            </td>

          </tr>
        </tbody>
      </table>

- Add the FSCFinancialAccountsSummary component to the Account record page.
- Add the FSCFinancialAccountDetails component to the Financial Account record page.
- Add the FSCFinancialAccountTransactionDetails component to the Financial Account record page.

1. To add the FSCFinancialAccountsSummary component to the Account record page:
    1. On the Account record page, go to Lightning App Builder.
    2. Drag Flexcard component from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
    3. In the Properties pane, select **FSCFinancialAccountsSummary** component in the Flexcard Name field.
        
        ![FSC FlexCards](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_flexcards_recordpage.png)
    4. Save your changes.
    5. If your page is new, activate the page.
2. To add the FSCFinancialAccountDetails and  FSCFinancialAccountTransactionDetails components to the Financial Account record page:
    1. On the Financial Account record page, go to Lightning App Builder.
    2. Drag Flexcard component from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
    3. In the Properties pane, select **FSCFinancialAccountDetails** component in the Flexcard Name field.
    4. Drag Flexcard component from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
    5. In the Properties pane, select **FSCFinancialAccountTransactionsDetails** component in the Flexcard Name field.
    6. Save your changes.
    7. If your page is new, activate the page.

#### See Also

- [_Salesforce Help_: Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)