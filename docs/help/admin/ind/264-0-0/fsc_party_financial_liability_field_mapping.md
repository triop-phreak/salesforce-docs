---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f6e480350976877128af7d0be0e3f8c150f188976b9d7c70339c970c9be4117
title: Field Mapping for Party Financial Liability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_party_financial_liability_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_party_financial_liability_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93b3928c2261a3d7ec217b331fe382014701b147db357e7ceb190b6a1d33f7a8
description: When you plan to migrate metadata and data for the Party Financial Liability object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Party Financial Liability

When you plan to migrate metadata and data for the Party Financial Liability object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In the Financial Services Cloud managed package, financial liability details are represented using the fields within the Assets and Liabilities object. In the standard data model, these details are represented using a separate object known as Party Financial Liability.

   
| Managed Package API Name | Managed Package Data Type | Standard API Name | Standard Data Type |
| --- | --- | --- | --- |
| Amount\_\_c | Currency | Value | Currency |
| AssetsAndLiabilitiesSource\_\_c | Picklist | — | — |
| AssetsAndLiabilitiesType\_\_c | Picklist | Type | Picklist |
| Description\_\_c | TextArea | Description | Text (255) |
| FinancialAccount\_\_c | Lookup (FinancialAccount\_\_c) | — | — |
| Household\_\_c | Lookup (Account) | — | — |
| Name | String | Name | Auto Number |
| OwnerType\_\_c | String | — | — |
| Ownership\_\_c | Picklist | ShareType | Picklist |
| PrimaryOwner\_\_c | Lookup (Account) | PartyId | Lookup (Account, Contact, PartyProfile, Applicant) |
| SourceSystemId\_\_c | String | SourceSystemIdentifier | External Lookup |
| — | — | ContactId | Lookup (Contact) |
| — | — | AccountId | Lookup (Account) |
| — | — | PartyProfile | Lookup (PartyProfile) |
| — | — | SharePercent | Percent (3, 5) |
| — | — | Status | Picklist |
| — | — | StartDate | Date |
| — | — | EndDate | Date |
| — | — | InterestRate | Percent |
| — | — | Term | Text |
| — | — | EstimatedMonthlyPayment | Currency |
| — | — | Lender | Text |
| — | — | LiabilityAccountIdentifier | Text |
| — | — | IsRepaymentActive | Boolean |
| — | — | VerficationStatus | Picklist |
| — | — | IsReadOnly | Boolean |
| — | — | OutstandingBalance | Currency |
| — | — | UsageType | StaticEnum |
| — | — | Applicant | Lookup (Applicant) |
| — | — | ApplicationForm | Lookup (ApplicantionForm) |