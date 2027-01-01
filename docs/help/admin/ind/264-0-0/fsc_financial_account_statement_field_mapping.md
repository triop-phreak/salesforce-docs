---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b9c371adfc0fdc14e7e5c07b1ffc400feee048713f068c5fcaedc0ecf3ed134
title: Field Mapping for Financial Account Statement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_account_statement_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_account_statement_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7717c000f752bb38486f3ed239b28680ef6f2980682ab128dbdc57a370813356
description: When you plan to migrate metadata and data for the Financial Account Statement object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Financial Account Statement

When you plan to migrate metadata and data for the Financial Account Statement object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In the Financial Services Cloud managed package, statement details are represented using the Billing Statement object. In the standard data model, these details are represented using the Financial Account Statement object.

   
| Managed Package API Name | Managed Package Data Type | Standard API Name | Standard Data Type |
| --- | --- | --- | --- |
| BalanceTransfers\_\_c | Currency | — | — |
| BillingPeriodEnd\_\_c | Date | EndDate | Date |
| BillingPeriodStart\_\_c | Date | StartDate | Date |
| CashAdvances\_\_c | Currency | — | — |
| Deposits\_\_c | Currency | — | — |
| EndingBalance\_\_c | Currency | — | — |
| FeesCharged\_\_c | Currency | — | — |
| FinancialAccount\_\_c | MasterDetail (FinancialAccount\_\_c) | FinancialAccount | MASTERDETAIL (FinancialAccount) |
| InterestThisPeriod\_\_c | Currency | — | — |
| InterestYTD\_\_c | Currency | — | — |
| LastPaymentDate\_\_c | Date | — | — |
| MinimumPaymentDue\_\_c | Currency | — | — |
| OtherCredits\_\_c | Currency | — | — |
| PastDueAmount\_\_c | Currency | — | — |
| PaymentDueDate\_\_c | Date | — | — |
| Payments\_\_c | Currency | — | — |
| PreviousBalance\_\_c | Currency | — | — |
| Purchases\_\_c | Currency | — | — |
| SourceSystemId\_\_c | String | SourceSystemIdentifier | External Lookup |
| StatementDate\_\_c | Date | — | — |
| Withdrawals\_\_c | Currency | — | — |
| InsurancePolicy\_\_c | Lookup (InsurancePolicy) | — | — |
| — | — | Description | Text (255) |
| — | — | Type | Picklist |
| — | — | Url | URL (255) |
| — | — | Name | Auto Number |