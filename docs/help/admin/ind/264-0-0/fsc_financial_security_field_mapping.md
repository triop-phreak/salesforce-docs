---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4eadcecfce967f4fbbdad391c6ac15fec7ebe5c277dda63775a4f3dff118f387
title: Field Mapping for Financial Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_security_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_security_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 891fd2a39a0b561e1630dac83987411b5d405ddc7dff9259de66febfe27e5073
description: When you plan to migrate metadata and data for the Financial Security object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Financial Security

When you plan to migrate metadata and data for the Financial Security object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In the Financial Services Cloud managed package, details of financial securities are represented using the Securities object. In the standard data model, these details are represented using the Financial Security object.

   
| Managed Package API Name | Managed Package Data Type | Standard API Name | Standard Data Type |
| --- | --- | --- | --- |
| AssetCategoryName\_\_c | Picklist | — | — |
| AssetCategory\_\_c | Picklist | — | — |
| AssetClass\_\_c | Picklist | AssetClass | Picklist |
| CUSIP\_\_c | Text | — | — |
| Exchange\_\_c | Picklist | StockExchange | Picklist |
| LastUpdated\_\_c | Date | MarketValueDateTime | DateTime |
| Price\_\_c | — | MarketValue | Currency |
| SecurityId\_\_c | — | SecurityIdentifier | Text |
| SecuritiesName\_\_c | — | — | — |
| SourceSystemId\_\_c | — | SourceSystemIdentifier | External Lookup |
| — | — | AssetSubclass | Picklist |
| — | — | EquityCategory | Picklist |
| — | — | Symbol | Text |
| Name | String | Name | Text (255) |