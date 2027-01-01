---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5aad82e073b38b6794a1d7576f45dbc8e6aa6dd55b5f7c78def0b1bf1cb65ca4
title: Add Participants to Financial Accounts in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_financial_account_parties.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_financial_account_parties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f15ce8285e2c61e41628403560f6f611551a1497d3c697263e88ec247f3fe39
description: A financial account can have multiple stakeholders related to it such as the owner of the vehicle financed through a loan, the guarantor of the loan, and the driver. You can track all accounts and contacts related to a vehicle loan or lease by using Financial Account Party records. Moreover, a single account can play multiple roles for a loan or lease. For example, a household member can be the driver and the leasee.
products:
  - Automotive
release: "264"
---
# Add Participants to Financial Accounts in Automotive Cloud

A financial account can have multiple stakeholders related to it such as the owner of the vehicle financed through a loan, the guarantor of the loan, and the driver. You can track all accounts and contacts related to a vehicle loan or lease by using Financial Account Party records. Moreover, a single account can play multiple roles for a loan or lease. For example, a household member can be the driver and the leasee.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49644e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49644e63 ">To create financial account parties:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49644e63 ">Use Vehicle and Asset Finance</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Financial Accounts**.
2. Open a record and go to the Relationships tab.
3. Click **New** on the Financial Account Parties related list.
4. For Account, select the customer related to the loan or lease.
5. For Contact, select a person related to the account.
6. For Role Start Date, select the date from when the party is related to the financial account.
    
    To view a financial account on the Account record page of the Finance Console for Automotive app, you must select this field.
7. For Role End Date, select the date until when the party is related to the financial account.
8. For Role, select one of the following:
    - Owner
    - Beneficiary
    - Leasee
    - Driver
    - Co-Owner
    - Guarantor
9. Click **Save**.
    
    The field Role Active is automatically selected.