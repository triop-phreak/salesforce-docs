---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0e2881ffe0a942a62ce2b5aaf9703064d08d955756dc77cf4564c57afc0c37c
title: How Are Financial Accounts Modeled?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_model_fin_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_fin_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c2bed372c43e2c748433ec7559347d9bacc2a3ca936bcf6b9ed6394d43ba043
description: You can either use standard objects or managed package objects to represent financial accounts and the parties involved with their financial accounts.
products:
  - Financial Services
release: "264"
---
# How Are Financial Accounts Modeled?

You can either use standard objects or managed package objects to represent financial accounts and the parties involved with their financial accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Model Financial Information by Using Financial Services Cloud Managed Package Objects

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297422e77">OBJECT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297422e80">REPRESENTS</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297422e83">RECORD TYPES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e77 ">Financial Account</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e80 ">A financial account, such as a brokerage account or bank account.</td>

            <td data-label="RECORD TYPES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e83 ">
              <ul>
                <li>Auto Loan</li>

                <li>Bank Account</li>

                <li>Checking Account</li>

                <li>Credit Card</li>

                <li>General Account</li>

                <li>HELOC</li>

                <li>Investment Account</li>

                <li>Loan Account</li>

                <li>Mortgage</li>

                <li>Savings Account</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e77 ">Charges and Fees</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e80 ">The charges and fees taken for servicing a Financial Account. Record types
              differentiate between “line of credit" (Credit) and "deposit" (Debit)
              accounts.</td>

            <td data-label="RECORD TYPES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e83 ">
              <ul>
                <li>Credit</li>

                <li>Debit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e77 ">Financial Account Role</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e80 ">The role occupied by a person or organizational entity that is involved with a
              financial account, such as a beneficiary or trustee.</td>

            <td data-label="RECORD TYPES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e83 ">
              <ul>
                <li>Account Role</li>

                <li>Contact Role</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e77 ">Financial Account Transaction</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e80 ">The transactions that have taken place on a Financial Account. </td>

            <td data-label="RECORD TYPES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e83 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e77 ">Billing Statement</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e80 ">Periodic summary of purchases, deposits, interest, fees, and charges against a
              Financial Account. Record types differentiate statement content and layouts between
              “line of credit" (Credit) and "deposit" (Debit) accounts. </td>

            <td data-label="RECORD TYPES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e83 ">
              <ul>
                <li>Credit</li>

                <li>Debit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e77 ">Card</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e80 ">The cards to access funds in a Financial Account.</td>

            <td data-label="RECORD TYPES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e83 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e77 ">Financial Holding</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e80 ">A holding in an investment account, such as 10,000 shares of Salesforce
              (CRM).</td>

            <td data-label="RECORD TYPES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e83 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e77 ">Securities</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e80 ">An asset that is part of a financial holding, such as a stock.</td>

            <td data-label="RECORD TYPES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e83 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Model Financial Information by Using Financial Account and Related Standard Objects

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297422e267">OBJECT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297422e270">REPRESENTS</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297422e273">FIELDS and PICKLIST VALUES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e267 ">Financial Account</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e270 ">A financial account, such as a brokerage account or bank account.</td>

            <td data-label="FIELDS and PICKLIST VALUES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e273 ">
              <p>The Type field with these picklist values is used to represent different types
                of financial accounts:</p>
              <ul>
                <li>Savings</li>
                <li>Checking</li>
                <li>Credit Card</li>
                <li>Mortgage</li>
                <li>Loan</li>
                <li>Investment</li>
                <li>Home Equity Line of Credit</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e267 ">Financial Account Party</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e270 ">Details about the role played by a person or organization involved with a
              financial account, such as a beneficiary, owner, and a trustee.</td>

            <td data-label="FIELDS and PICKLIST VALUES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e273 ">—</td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e267 ">Financial Account Balance</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e270 ">Details about the financial account balances.</td>

            <td data-label="FIELDS and PICKLIST VALUES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e273 ">
              <p>The Type field with these picklist values is used to represent different types
                of financial account balances:</p>
              <ul>
                <li>Total Balance</li>
                <li>Current Posted Balance</li>
                <li>Principal Balance</li>
                <li>Lease Balance</li>
                <li>Available Credit</li>
                <li>Available Balance</li>
                <li>Pending Withdrawal</li>
                <li>Pending Deposit</li>
                <li>Minimum Payment</li>
                <li>Balance Last Statement</li>
                <li>Cash Balance</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e267 ">Financial Account Transaction</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e270 ">Details about the transactions associated with a financial account.</td>

            <td data-label="FIELDS and PICKLIST VALUES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e273 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e267 ">Financial Account Address&nbsp;</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e270 ">Details about each address related to a financial account, such as
              communication address, billing address, and statement address.</td>

            <td data-label="FIELDS and PICKLIST VALUES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e273 ">
              <p>The Type field with these picklist values is used to represent different types
                of financial account addresses:</p>
              <ul>
                <li>Statement Address</li>
                <li>Communication Address</li>
                <li>Billing Address</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e267 ">Financial Account Statement</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e270 ">Details about a financial account statement.</td>

            <td data-label="FIELDS and PICKLIST VALUES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e273 ">
              <p>The Type field with these picklist values is used to represent different types
                of financial statements:</p>
              <ul>
                <li>Periodic Statement</li>
                <li>Balance Statement</li>
                <li>Account Closure Statement</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e267 ">Financial Account Fee</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e270 ">The fee that's applicable on the financial account to service various requests,
              such as a request for stop payment or a duplicate card.</td>

            <td data-label="FIELDS and PICKLIST VALUES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e273 ">
              <p>The Type field with these picklist values is used to represent different types
                of financial fees:</p>
              <ul>
                <li>Stop Payment Fee</li>
                <li>New Cheque Book Fee</li>
                <li>Duplicate Card Fee</li>
                <li>Loan processing fees</li>
                <li>Late payment fee</li>
                <li>Prepayment charges</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e267 ">Issued Card</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e270 ">Details about the card issued to a customer, such as debit card, credit card,
              prepaid card, gift card, and any other card type.</td>

            <td data-label="FIELDS and PICKLIST VALUES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e273 ">
              <p>The Type field with these picklist values is used to represent different types
                of cards:</p>
              <ul>
                <li>Credit Card</li>
                <li>Credit Card</li>
                <li>Prepaid Card</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e267 ">Securities Holding</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e270 ">A holding in an investment account, such as 10,000 shares of Salesforce
              (CRM).</td>

            <td data-label="FIELDS and PICKLIST VALUES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e273 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e267 ">Financial Security</td>

            <td data-label="REPRESENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e270 ">A financial security, such as a stock or bond.</td>

            <td data-label="FIELDS and PICKLIST VALUES" class="slds-cell-wrap" style="vertical-align:top;" headers="d297422e273 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Financial Services Cloud Standard and Custom Objects](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/fsc_api_access_and_usage.htm)