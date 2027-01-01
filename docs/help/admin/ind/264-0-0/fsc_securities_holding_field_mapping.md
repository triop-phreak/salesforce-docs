---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 182284d477d4be99e583b765e381b87e82f71b4a5f382a9260167e0af04272bf
title: Field Mapping for Securities Holding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_securities_holding_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_securities_holding_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f38386f8b9e2b67667430f6241b034349e700bea0a48b8675c0a568eeb1d76d
description: When you plan to migrate metadata and data for the Securities Holding object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Securities Holding

When you plan to migrate metadata and data for the Securities Holding object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In the Financial Services Cloud managed package, security holding details are represented using the Financial Holding object. In the standard data model, these details are represented using the Securities Holding object.

   
| Managed Package API Name | Managed Package Data Type | Standard API Name | Standard Data Type |
| --- | --- | --- | --- |
| AssetCategoryName\_\_c | Picklist | AssetCategoryName | Picklist |
| AssetClass\_\_c | Picklist | AssetClass | Picklist |
| AssetCategory\_\_c | Picklist | AssetCategory | Picklist |
| FinancialAccount\_\_c | MasterDetail (FinancialAccount\_\_c) | FinancialAccount | Lookup |
| GainLoss\_\_c | Currency | GainLoss | Currency |
| Household\_\_c | Lookup (Account) | Household | Lookup (Account) |
| LastUpdated\_\_c | Date | LastUpdated | DateTime |
| MarketValue\_\_c | Currency | MarketValue | Currency |
| PercentChange\_\_c | Percent | PercentChange | Percent |
| Price\_\_c | Currency | Price | Currency |
| PrimaryOwner\_\_c | Lookup (Account) | PrimaryOwner | Lookup (Account) |
| PurchasePrice\_\_c | Currency | PurchasePrice | Currency |
| Securities\_\_c | Lookup (Securities\_\_c) | FinancialSecurity | Lookup |
| Shares\_\_c | Number | Shares | Double |
| SourceSystemId\_\_c | Text | SourceSystemIdentifier | Text |
| Symbol\_\_c | Text / Formula(Securities\_\_r.Name) | — | — |
| — | — | InsurancePolicy | Lookup |
| — | — | SourceSystem | Text |
| Name | String | Name | Text |