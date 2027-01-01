---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a9e96b3a8a7991c5c41e0105f5d0994b522ec5e80d0545f9e791114b1aba220
title: Legal Entity Accounting Periods Closure and Reopening
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_legal_entity_accounting_periods_close_and_reopen.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_legal_entity_accounting_periods_close_and_reopen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2889631d946365ddaadbf0caea3db969c1cdc977cac06cd536b59afe7ab5078
description: Close legal entity accounting periods and accounting periods after their duration ends to maintain data integrity. Reopen legal entity accounting periods to reconcile receivable transactions.
products:
  - Revenue Cloud
release: "264"
---
# Legal Entity Accounting Periods Closure and Reopening

Close legal entity accounting periods and accounting periods after their duration ends to maintain data integrity. Reopen legal entity accounting periods to reconcile receivable transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with
            Revenue Cloud</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>The feature is available for the Invoice and Credit memo records, and their related
              records with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing
                license</a>. </p>
            <p style="margin-bottom:0;">This feature is available for the Payment, Refund, and Debit Memo records,
              and their related records with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account
              executive for more information.</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Importance of Legal Entity Accounting Period Closure](https://help.salesforce.com/s/articleView?id=ind.billing_legal_entity_accounting_period_closure_importance.htm&release=264.0.0&type=5)**  
    Closing an accounting period, both at the legal entity level and the enterprise accounting period level, is a formal act that signifies all transactions within that period are posted from sub-ledger to your enterprise general ledger.
- **[Close Legal Entity Accounting Periods](https://help.salesforce.com/s/articleView?id=ind.billing_legal_entity_accounting_periods_close.htm&release=264.0.0&type=5)**  
    Maintain financial data integrity and accurate reporting by finalizing all transactions and closing the legal entity accounting periods at the end of their related accounting periods.
- **[Reopen a Legal Entity Accounting Period](https://help.salesforce.com/s/articleView?id=ind.billing_legal_entity_accounting_period_reopen.htm&release=264.0.0&type=5)**  
    Reopen legal entity accounting periods to reconcile any previous journal entries. This exercise helps maintain accurate and compliant financial records during accounting period closure.
- **[Close an Accounting Period](https://help.salesforce.com/s/articleView?id=ind.billing_accounting_periods_close.htm&release=264.0.0&type=5)**  
    Close an accounting period after its duration ends and after all journal entries are validated for financial reporting of that period.