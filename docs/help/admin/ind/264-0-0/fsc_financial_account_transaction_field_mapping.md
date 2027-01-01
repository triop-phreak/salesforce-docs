---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bc1e2f81739fb22dd1ae67cceb86cce1a5061edd01986fd766228b85c895bf6
title: Field Mapping for Financial Account Transaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_account_transaction_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_account_transaction_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9201aeca64c2684cf4495b62339f53ca488db964d7579984070651dc48164565
description: When you plan to migrate metadata and data for the Financial Account Transaction object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Financial Account Transaction

When you plan to migrate metadata and data for the Financial Account Transaction object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Financial account transaction details are represented using the Financial Account Transaction object both in the Financial Management Cloud managed package and in the standard data model.

    
| Managed Package API Name | Managed Package Data Type | Standard API Name | Standard Data Type | Notes |
| --- | --- | --- | --- | --- |
| Amount\_\_c | Currency (16,2) | Amount | Currency | — |
| Description\_\_c | Text (255) | Description | Text | — |
| FinancialAccount\_\_c | Lookup (FinancialAccount) | FinancialAccountId | Master/Detail | — |
| PostDate\_\_c | Date/Time | PostedDate | DateTime | — |
| SourceSystemId\_\_c | Text (100) (External ID) | SourceSystemIdentifier | Text(ExternalId) | — |
| TransactionDate\_\_c | Date/Time | TransactionDate | DateTime | — |
| — | — | Name | Auto Number | — |
| TransactionStatus\_\_c | Picklist | Status | Picklist (Dynamic Enum) | — |
| TransactionType\_\_c | Picklist | Type | Picklist (Dynamic Enum) | — |
| — | — | SubType | Picklist (Dynamic Enum) | — |
| — | — | DebitCreditIndicator | Picklist (Static Enum) | — |
| AllocatedEscrowPayment\_\_c | Currency | — | — | In the standard data model, allocated escrow payment is represented as a picklist option within the SubType field. |
| AllocatedFeeAmount\_\_c | Currency | — | — | In the standard data model, allocated fee amount is represented as a picklist option within the SubType field. |
| AllocatedInterestAmount\_\_c | Currency | — | — | In the standard data model, allocated interest amount is represented as a picklist option within the SubType field. |
| AllocatedPrincipalAmount\_\_c | Currency | — | — | In the standard data model, allocated principal amount is represented as a picklist option within the SubType field. |
| BillingStatements\_\_c | Reference | — | — | — |
| CardAccountID\_\_c | String | — | — | — |
| Claim\_\_c | Reference | — | — | — |
| DisputeReason\_\_c | Picklist | — | — | — |
| EscrowBalance\_\_c | Currency | — | — | In the standard data model, escrow balance is represented as a picklist option within the SubType field. |
| InsurancePolicy\_\_c | Reference | — | — | — |
| MerchantCategoryCode\_\_c | String | — | — | — |
| PrincipalBalance\_\_c | Currency | — | — | In the standard data model, principal balance is represented as a picklist option within the SubType field. |
| RunningBalance\_\_c | Currency | — | — | In the standard data model, running balance is represented as a picklist option within the SubType field. |
| SourceTransactionType\_\_c | String | — | — | — |
| TransactionId\_\_c | Text | TransactionIdentifier | Text | — |
| WaiverReason | Picklist | — | — | — |
| — | — | TransactionCode | Text | — |