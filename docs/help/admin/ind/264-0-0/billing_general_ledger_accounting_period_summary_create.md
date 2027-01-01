---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74b83ed64b8b13179c0a0b74a7fd7836374b741f0619b7bf73f2f539754c323a
title: Create General Ledger Accounting Period Summary Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_general_ledger_accounting_period_summary_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_accounting_period_summary_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e0b9bfa0f3042cd26977e5d675f5f1a801dd36ba3c5b21ca189ff73533d6b33
description: General Ledger Accounting Period Summary records are automatically created when the Create General Ledger Accounting Period Summary Records for Multiple Currencies or the Create General Ledger Accounting Period Summary Records data processing engine runs during legal entity accounting period closure. You can create them manually as well. General ledger accounting period summaries are created to capture the opening balance and closing balance for general ledger accounts of a legal entity accounting period.
products:
  - Revenue Cloud
release: "264"
---
# Create General Ledger Accounting Period Summary Manually

General Ledger Accounting Period Summary records are automatically created when the Create General Ledger Accounting Period Summary Records for Multiple Currencies or the Create General Ledger Accounting Period Summary Records data processing engine runs during legal entity accounting period closure. You can create them manually as well. General ledger accounting period summaries are created to capture the opening balance and closing balance for general ledger accounts of a legal entity accounting period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20488e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20488e75 ">To create general ledger accounting period summary:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20488e75 "> Accounts Receivables Admin permission set</td>

          </tr>
        </tbody>
      </table>

You can manually create a General Ledger Accounting Period Summary records only when the status of the legal entity accounting period is Open. You can create a general ledger accounting period summary for every combination of general ledger account and legal entity accounting period.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

For Salesforce orgs that are created in Winter ’26, the General Ledger Accounting Period Summaries tab is available by default. For Salesforce orgs that are created before Winter ’26, [change the tab settings for this object to Default On](https://help.salesforce.com/s/articleView?id=platform.users_tab_visibility.htm&language=en_US).

1. From the App Launcher, find and select **General Ledger Accounting Period Summaries**.
2. Click **New**.
3. Select a legal entity accounting period.
4. Select the general ledger account that you want to calculate the balances for.
5. Enter the total debit amount.
6. Enter the total credit amount.
7. Enter the opening balance amount.
8. Save your work.

The closing balance amount for the general ledger accounting period summary is automatically derived based on the type of the general ledger account. You can edit the general ledger accounting period summary when the status of the related legal entity accounting period is Pending Closure, Opened, or Reopened.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The Total Debit Amount, Total Credit Amount, Opening Balance Amount, and Closing Balance Amount fields of manually created General Ledger Accounting Period records are updated automatically when their related legal entity accounting period is closed.

#### See Also

- [DPE: Create General Ledger Accounting Period Summary Records for Multiple Currencies](https://help.salesforce.com/s/articleView?id=ind.billing_legal_entity_accounting_periods_close_result.htm&release=264.0.0&type=5 "When you close legal entity accounting period, the system runs three Data Processing Engine (DPE) definitions in a sequence.")