---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ec33842c5ab2b4b28354b7203c2e768c9c487034a6367d0321c10d0d4aa9f13
title: Track Payments and Transactions for Financial Accounts in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_financial_account_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_financial_account_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74875cac50fb9d60f217e7413217cfec494c81db87af28102a3b971d97c83a87
description: View details of each transaction made against a loan or lease, and the summarized billing statements for a financial account in the Finance Console for Automotive app. You can track the credit and debit transactions along with details such as transaction status, status, and amount. You can also track the billing statements and the balance summary on a specific date for a financial account.
products:
  - Automotive
release: "264"
---
# Track Payments and Transactions for Financial Accounts in Automotive Cloud

View details of each transaction made against a loan or lease, and the summarized billing statements for a financial account in the Finance Console for Automotive app. You can track the credit and debit transactions along with details such as transaction status, status, and amount. You can also track the billing statements and the balance summary on a specific date for a financial account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42107e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42107e63 ">To create financial account transactions, financial account statements, and financial
              account balances:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42107e63 ">Use Vehicle and Asset Finance</td>

          </tr>
        </tbody>
      </table>

Typically, you import your data for financial account transactions and financial account statements from external captive dealer management systems or banking applications.

1. To create a financial account transaction:
    1. From the App Launcher, find and select **Financial Accounts**.
    2. Open a record and go the Financial Account Timeline component.
    3. Click **New** and select **Financial Account Transaction**.
    4. For Amount, enter the transaction amount.
    5. For Debit Credit Indicator, select **Debit** or **Credit**.
    6. Select a transaction date.
    7. Enter a description to add details.
        
        Description is one of the filters that you can use to search for required transactions on the Account and Financial Account pages. So we recommend you add a meaningful description that allows users to effectively search for keywords.
    8. Select the date when the transaction was posted.
    9. For Status, select **Pending** or **Booked**.
    10. Select the type and subtype of the transaction.
    11. Click **Save**.
2. To create a financial account statement:
    1. From the App Launcher, find and select **Financial Accounts**.
    2. Open a record and go to the Billing Statements tab.
    3. Click **New** on the Financial Account Statements related list.
    4. Select the start date of the statement period.
    5. Select the end date of the statement period.
    6. Select the type of the transaction such as periodic statement or account closure statement.
    7. For URL, add a link to the statement attachment or file.
    8. Click **Save**.

You can also track the balance amount as of date for a financial account on the Financial Account Timeline. A Financial Account Balance record shows the balance amount along with a timestamp for when the balance was last retrieved from an external data source. You can view balances for different purposes, such as the available credit, total balance, principal balance, or lease balance.