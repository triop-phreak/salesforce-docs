---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6db61b2d30bdf0ac662e5589c8db222aa7e4fa1319ea76a9047ffb6c169a8ecb
title: Field Mapping for Party Financial Asset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_party_financial_asset_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_party_financial_asset_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9999bd468e54488348eda08474020fc21f954dbeaa531934f4f6c07dcaaa58c5
description: When you plan to migrate metadata and data for the Party Financial Asset object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Party Financial Asset

When you plan to migrate metadata and data for the Party Financial Asset object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In the Financial Services Cloud managed package, financial asset details are represented using the fields within the Assets and Liabilities object. In the standard data model, these details are represented using a separate object known as Party Financial Asset.

   
| Managed Package API Name | Managed Package Data Type | Standard API Name | Standard Data Type |
| --- | --- | --- | --- |
| Amount\_\_c | Currency | ValuationAmount | Currency (18, 0) |
| AssetsAndLiabilitiesSource\_\_c | Picklist | — | — |
| AssetsAndLiabilitiesType\_\_c | Picklist | Type | Picklist |
| Description\_\_c | TextArea | Description | Text Area (255) |
| Household\_\_c | Lookup (Account) | — | — |
| OwnerType\_\_c | String | — | — |
| Ownership\_\_c | Picklist | — | — |
| PrimaryOwner\_\_c | Lookup (Account) | PartyId | Lookup (Account, Contact, PartyProfile, Applicant) |
| SourceSystemId\_\_c | String | SourceSystemIdentifier | External Lookup |
| Name | String | Name | Auto Number |
| — | — | Status | Picklist |
| — | — | DeclarationDateTime | Date/Time |
| — | — | OwnershipStartDateTime | Date/Time |
| — | — | OwnershipEndDateTime | Date/Time |
| — | — | ValuationDateTime | Date/Time |
| — | — | OwnershipPercent | Percent (3, 3) |
| — | — | AssetId | Lookup (Asset) |
| — | — | UsageType | Picklist |
| — | — | SerialNumber | TEXT |
| — | — | MakeName | TEXT |
| — | — | ModelName | TEXT |
| — | — | ModelYear | TEXT |
| — | — | OwnershipType | Picklist |
| — | — | PayoffDueAmount | CURRENCY |
| — | — | PurchaseAmount | CURRENCY |
| — | — | PledgedAmount | CURRENCY |
| — | — | VerificationStatus | Picklist |
| — | — | IsReadOnly | BOOLEAN |
| — | — | IsLienExisting | BOOLEAN |
| — | — | PartyProfile | Lookup (PartyProfile) |
| — | — | Applicant | Lookup (Applicant) |