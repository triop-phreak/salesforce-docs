---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aeac8be558be1e6ad924b1dc2381cf62e8c9d90852c366000d9197aaa72e3d12
title: Track Fees and Charges for Financial Accounts in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_financial_account_fees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_financial_account_fees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bfc5c316fd31c4f21a23d4e520730e5d6c9e3ed8b36fc94415fc31134ab8fec
description: Track the fees and charges levied on a loan or lease account, such as maintenance charges, end-of-lease fees, and excess mileage charges. The Fees tab on a Financial Account record page in the Finance Console for Automotive app shows all fees related to a loan or a lease.
products:
  - Automotive
release: "264"
---
# Track Fees and Charges for Financial Accounts in Automotive Cloud

Track the fees and charges levied on a loan or lease account, such as maintenance charges, end-of-lease fees, and excess mileage charges. The Fees tab on a Financial Account record page in the Finance Console for Automotive app shows all fees related to a loan or a lease.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d142935e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142935e63 ">To create financial account fees:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142935e63 ">Use Vehicle and Asset Finance</td>

          </tr>
        </tbody>
      </table>

Typically, you import your data for financial account fees from external captive dealer management systems or banking applications.

1. From the App Launcher, find and select **Financial Accounts**.
2. Open a record and go to the **Fees** tab.
3. Click **New** on the Financial Account Fees related list.
4. For Rate, enter an amount in percentage that’s charged for the request.
5. For Type, select one of the following values:
    - Loan Processing Fee
    - Late Payment Fee
    - Prepayment Charge
    - Turn-In Fee
    - Excess Mileage Charge
    - Late Payment Fee
    - Wear and Tear Fee
6. For Frequency, specify how frequently the charge is deducted, such as one-time or monthly.
7. For Amount, enter the charge value.
8. For Start Date, enter the date from when the charge is applicable.
9. For End Date, enter the date until when the charge is applicable.
10. Click **Save**.