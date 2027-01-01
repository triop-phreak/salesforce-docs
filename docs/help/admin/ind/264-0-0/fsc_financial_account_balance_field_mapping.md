---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 881a2ea4db2184be06d1455fde8b2867958f0c4e0addac48bc093ee735defadc
title: Field Mapping for Financial Account Balance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_account_balance_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_account_balance_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf2368d14260240d22ed4a555e889ae99a73e1aafdc7aa260e4ebecf08d1c328
description: When you plan to migrate metadata and data for the Financial Account Balance object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Financial Account Balance

When you plan to migrate metadata and data for the Financial Account Balance object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In the Financial Services Cloud managed package, balance details are represented using the fields within the Financial Account object. In the standard data model, balance details are represented using a separate object known as Financial Account Balance.

    
| Managed Package API Name | Managed Package Data Type | Standard API Name | Standard Data Type | Notes |
| --- | --- | --- | --- | --- |
| Balance\_\_c | Currency (16,2) | Type | Picklist | — |
| CashBalance\_\_c | Currency (16,2) | Type | Picklist | In the standard data model, cash balance is represented as a picklist option within the Type field. |
| InterestBalance\_\_c | Currency (16,2) | Type | Picklist | In the standard data model, interest balance is represented as a picklist option within the Type field. |
| EscrowBalance\_\_c | Currency (16,2) | Type | Picklist | In the standard data model, escrow balance is represented as a picklist option within the Type field. |
| AvailableCredit\_\_c | Currency (16,2) | Type | Picklist | In the standard data model, available credit is represented as a picklist option within the Type field. |
| CurrentPostedBalance\_\_c | Currency (16,2) | Type | Picklist | In the standard data model, current posted balance is represented as a picklist option within the Type field. |
| PrincipalBalance\_\_c | Currency (16,2) | Type | Picklist | In the standard data model, principal balance is represented as a picklist option within the Type field. |
| BalanceLastStatement\_\_c | Currency (16,2) | Type | Picklist | In the standard data model, balance last statement is represented as a picklist option within the Type field. |
| MinimumPayment\_\_c | Currency (16,2) | Type | Picklist | In the standard data model, minimum payment is represented as a picklist option within the Type field. |
| PendingDeposits\_\_c | — | Type | Picklist | In the standard data model, pending deposit is represented as a picklist option within the Type field. |
| PendingWithdrawals\_\_c | Currency (16,2) | Type | Picklist | In the standard data model, pending withdrawal is represented as a picklist option within the Type field. |
| Type\_\_c | Currency (16,2) | Type | Picklist | — |
| — | — | FinancialAccount | Master/ Detail | — |
| — | — | Amount | Currency | — |
| — | — | BalanceAsOfDate | DateTime | — |
| SourceSystemIdentifier | External Lookup | SourceSystemIdentifier | External Lookup | — |
| Name | Text (80) | Name | Auto Number | — |