---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9df92f23eabbb7bfd91f1fc94c618a87117812f3a2243e57b0e4be40783eaf5
title: Create General Ledger Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_general_ledger_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_general_ledger_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8d8e40273ceb98f367e212cc6a80ac541b1f7de32c3e49042b142c93777976e
description: Set up a chart of accounts for your organization's legal entities by creating general ledger accounts. Use these accounts to categorize your billing transactions by accounting type and report them in your company’s financial statements.
products:
  - Insurance
release: "264"
---
# Create General Ledger Accounts

Set up a chart of accounts for your organization's legal entities by creating general ledger accounts. Use these accounts to categorize your billing transactions by accounting type and report them in your company’s financial statements.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example Illustrative sample chart of ledger accounts of a brokerage.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Sample chart of ledger accounts">
            <caption>Sample chart of ledger accounts</caption>
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131498e43">Account Number/ Code</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131498e46">Account Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131498e49">Description and Use</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d131498e43 d131498e46 d131498e49 ">Assets (1000-1999)</td>

              </tr>
              <tr class="">
                <td data-label="Account Number/ Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e43 ">1110</td>

                <td data-label="Account Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e46 ">Cash - Operating</td>

                <td data-label="Description and Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e49 ">Main bank account for operational cash, salaries, and expenses.</td>

              </tr>
              <tr class="">
                <td data-label="Account Number/ Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e43 ">1120</td>

                <td data-label="Account Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e46 ">Cash - Premium Trust</td>

                <td data-label="Description and Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e49 ">Legally separate account holding client premiums before remittance to carriers.
                  A fiduciary asset.</td>

              </tr>
              <tr class="">
                <td data-label="Account Number/ Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e43 ">1210</td>

                <td data-label="Account Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e46 ">Premiums Receivable - Insured</td>

                <td data-label="Description and Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e49 ">Amounts due from policyholders for gross premium, fees, and taxes.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d131498e43 d131498e46 d131498e49 ">Liabilities (2000-2999)</td>

              </tr>
              <tr class="">
                <td data-label="Account Number/ Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e43 ">2110</td>

                <td data-label="Account Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e46 ">Accounts Payable - Carrier</td>

                <td data-label="Description and Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e49 ">Net premium (gross premium less commission) owed to the insurance
                  carrier.</td>

              </tr>
              <tr class="">
                <td data-label="Account Number/ Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e43 ">2120</td>

                <td data-label="Account Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e46 ">Accounts Payable - Carrier Fees</td>

                <td data-label="Description and Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e49 ">Pass-through fees collected from the insured and owed to the carrier.</td>

              </tr>
              <tr class="">
                <td data-label="Account Number/ Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e43 ">2410</td>

                <td data-label="Account Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e46 ">Commission Payable</td>

                <td data-label="Description and Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e49 ">Commissions owed to internal producers or external sub-brokers for policies
                  they have sold.</td>

              </tr>
              <tr class="">
                <td data-label="Account Number/ Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e43 ">2510</td>

                <td data-label="Account Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e46 ">Tax Payable</td>

                <td data-label="Description and Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e49 ">Taxes collected from insureds and owed to tax authorities.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d131498e43 d131498e46 d131498e49 ">Revenue (4000-4999)</td>

              </tr>
              <tr class="">
                <td data-label="Account Number/ Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e43 ">4110</td>

                <td data-label="Account Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e46 ">Commission Income</td>

                <td data-label="Description and Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e49 ">Primary revenue source. Earned for placing policies with carriers.</td>

              </tr>
              <tr class="">
                <td data-label="Account Number/ Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e43 ">4210</td>

                <td data-label="Account Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e46 ">Fee Income</td>

                <td data-label="Description and Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e49 ">Revenue from fees charged directly to clients for distinct services (e.g.,
                  consulting). </td>

              </tr>
              <tr class="">
                <td data-label="Account Number/ Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e43 ">4810</td>

                <td data-label="Account Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e46 ">Investment Income</td>

                <td data-label="Description and Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e49 ">Income earned from investments held in operating or other accounts.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d131498e43 d131498e46 d131498e49 ">Expenses (5000-5999)</td>

              </tr>
              <tr class="">
                <td data-label="Account Number/ Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e43 ">5110</td>

                <td data-label="Account Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e46 ">Commission Expense</td>

                <td data-label="Description and Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e49 ">Commissions paid to internal producers or external sub-brokers.</td>

              </tr>
              <tr class="">
                <td data-label="Account Number/ Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e43 ">5200</td>

                <td data-label="Account Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e46 ">Salaries &amp; General Admin</td>

                <td data-label="Description and Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d131498e49 ">Standard operating expenses like payroll, rent, and utilities.</td>

              </tr>
            </tbody>
          </table>