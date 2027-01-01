---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6cac3b6e013e4439b00571618467810a0752a6088c887f13739f338b70a7c87
title: Reopen a Legal Entity Accounting Period
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_legal_entity_accounting_period_reopen.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_legal_entity_accounting_period_reopen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99fd7de974cab4bb0c674e1314e1106b8b809507b2618272a62f94d40809dbf2
description: Reopen legal entity accounting periods to reconcile any previous journal entries. This exercise helps maintain accurate and compliant financial records during accounting period closure.
products:
  - Revenue Cloud
release: "264"
---
# Reopen a Legal Entity Accounting Period

Reopen legal entity accounting periods to reconcile any previous journal entries. This exercise helps maintain accurate and compliant financial records during accounting period closure.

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
              <span>Revenue Cloud</span>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This feature is available for the Invoice and Credit Memo records, and their related
                records with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Advanced license or the <span>Revenue Cloud</span> Billing
                  license</a>.</p>
              <p>This feature is available for the Payment, Refund, and Debit Memo
                records, and their related records with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Billing license</a>. Contact your Salesforce account
                executive for more information.</p>
              <p style="margin-bottom:0;">The Delete Transaction Journals with Unrealized
                Foreign Exchange Gains or Losses data processing engines is available only with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Billing license</a>.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83258e105">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83258e105 ">To reopen legal entity accounting periods:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83258e105 ">
              <p>Accounts Receivables Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before reopening a legal entity accounting period, make sure the status of the related Accounting Period record is Open.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Make sure that data pipelines is enabled. See [Enable Data Piepelines](https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm&language=en_US).

1. Open the legal entity accounting period that you want to reopen.
2. Click **Reopen Legal Entity Accounting Period** and confirm that you want to reopen it.

When you click Reopen Legal Entity Accounting Period, the Delete Transaction Journals with Unrealized Foreign Exchange Gains or Losses data processing engine deletes all unrealized foreign exchange gain and loss transaction journals that were created during the legal entity accounting period closure. The Legal Entity Accounting Period record opens immediately and its status changes to Reopened.

#### See Also

- [Close Legal Entity Accounting Periods](https://help.salesforce.com/s/articleView?id=ind.billing_legal_entity_accounting_periods_close.htm&release=264.0.0&type=5 "Maintain financial data integrity and accurate reporting by finalizing all transactions and closing the legal entity accounting periods at the end of their related accounting periods.")