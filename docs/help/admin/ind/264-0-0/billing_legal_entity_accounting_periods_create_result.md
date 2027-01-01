---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cebf310d39a501b3d6d18320d708892a0c0ee309d920fede9e07fd558e4adae6
title: Considerations and Result
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_legal_entity_accounting_periods_create_result.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_legal_entity_accounting_periods_create_result.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fba0bbeb4a4d61dc2154ae5075e46ed68ca222317b781588c0e6dd06b9c572c4
description: Review the considerations for selecting a valid accounting period. Learn how legal entities assigned to accounting periods are automatically populated on the billing transactions.
products:
  - Revenue Cloud
release: "264"
---
# Considerations and Result

Review the considerations for selecting a valid accounting period. Learn how legal entities assigned to accounting periods are automatically populated on the billing transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Considerations for Selecting Accounting Period

When you select an accounting period while assigning legal entities to accounting periods, keep these considerations in mind.

- The accounting period can't overlap with any existing accounting period for the same legal entity.
- There can't be any gaps between the selected period and the previous or next accounting periods for the same legal entity.
- The total duration between the earliest and latest accounting period for a single legal entity can't be longer than 10 years.

## Automatic Population of Legal Entity Accounting Period

The system automatically populates the legal entity accounting period when invoices, credit memos, and debit memos are posted, and when payments and refunds are processed. The system matches the legal entity and finds the open legal entity accounting period where the billing transaction's date falls within the accounting period's date range.

This table lists the date field on the billing transactions or related billing transactions that the system uses to calculate the legal entity accounting period.

 
| Billing Transactions | Date Field |
| --- | --- |
| Invoice | Invoice Date |
| Invoice Line | Invoice Date of the related Invoice record |
| Invoice Line Tax | Tax Effective Date |
| Credit Memo | Credit Date |
| Credit Memo Line | Credit Date of the related Credit Memo record |
| Credit Memo Line Tax | Tax Effective Date |
| Debit Memo Line | Posted Date of the related Debit Memo record |
| Debit Memo Line Tax | Tax Effective Date of the related Debit Memo Line record |
| Payment | Effective Date |
| Payment Line Invoice | Effective Date |
| Payment Line Invoice Line | Effective Date Time |
| Refund | Effective Date |
| Refund Line Payment | Effective Date |
| Credit Memo Invoice Application | Effective Date |
| Credit Memo Line Invoice Line | Effective Date Time |
| Credit Memo Refund | Effective Date Time |
| Credit Memo Line Refund | Effective Date Time |

This table shows the system's behavior in these scenarios.

 
| Scenario | Behavior |
| --- | --- |
| No legal entity is selected for the billing transaction. | The system uses the legal entity accounting period that's related to the [default legal entity](https://help.salesforce.com/s/articleView?id=ind.billing_setup_default_records.htm&language=en_US) of your Salesforce org. |
| No open legal entity accounting period is available for the legal entity and date of the billing transaction. | The system leaves the Legal Entity Accounting Period field on the billing transaction blank. |
| If the matching legal entity accounting period is closed | The system finds the next open legal entity accounting period. |

All the related billing transactions appear on the related list of the Legal Entity Accounting Period record.

![Legal entity accounting period related list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_leap_related_list.png)

When the system creates transaction journal records using the general ledger account assignment rules, it copies the legal entity accounting period from the billing transaction record.

## Usage of Legal Entity Accounting Period

During the legal entity accounting period closure, the system validates the billing transaction record's legal entity and transaction date with the legal entity accounting period. See [Legal Entity Accounting Period Closure Procedure](https://help.salesforce.com/s/articleView?id=ind.billing_legal_entity_accounting_periods_close_result.htm&language=en_US).

## Considerations for Editing Legal Entity Accounting Period

Review these considerations before editing the Legal Entity Accounting Period field on billing transactions.

- The Legal Entity Accounting Period field can't be edited if the specified legal entity accounting period is closed.
- The legal entity of the new legal entity accounting period must be same as the legal entity of the billing transaction.
- When a legal entity accounting period is missing on the billing transaction, specify a legal entity accounting period that's in Open or Reopen status where the date of the billing transaction is within the accounting period's start and end dates. If that legal entity accounting period is closed, specify the next open legal entity accounting period.
- When legal entity is edited on a billing transaction, update the billing transaction's Legal Entity Accounting Period field manually.
- If the Legal Entity Accounting Period field is automatically updated when you edit the legal entity of a billing transaction, or if you edit the Legal Entity Accounting Period field on a billing transaction record for which transaction journals and general ledger accounting period summaries have been created, then:
    - Manually update the Legal Entity Accounting Period field on the transaction journals created for the general ledger accounting assignment rule.
    - Reopen and close Legal Entity Accounting Period record to update the foreign exchange unrealized gain and loss transaction journals and the general ledger accounting period summaries.
    - Manually update the existing foreign exchange realized gain and loss transaction journals that are created for the Payment Line Invoice, Payment Line Invoice Line, and Credit Memo Line Invoice Line records.