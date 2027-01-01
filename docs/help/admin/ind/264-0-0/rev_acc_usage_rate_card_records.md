---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6bca58e22b60fb0764ba29703f149cfd31700c28fe14c06d856ca326eb812f6
title: Usage Product and Rate Card Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_usage_rate_card_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_usage_rate_card_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c498acbf33d36cb5c78126c8aac44acf0663c0e6268ea2101b0ee2eaf0d039e
description: Review the sample catalog, product, usage resources, grants, and rate card loaded by the bundle.
products:
  - Revenue Cloud
release: "264"
---
# Usage Product and Rate Card Records

Review the sample catalog, product, usage resources, grants, and rate card loaded by the bundle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Catalog and Product

The bundle places one anchor product in one catalog category and adds a quarterly price.

  
| Record | Name | Details |
| --- | --- | --- |
| Catalog | QuantumBit Cloud Software | Code PC-QB-CLOUD-SW-LICENSES. Type is Sales. |
| Category | QuantumBit Licenses | Code PCAT-QB-DB. Navigational category in that catalog. |
| Product | QuantumBit Cloud Database | Code QB-DB-UBC. Usage model type is Anchor. Quantity unit is Each. |
| Selling model | Term Quarterly | Term-defined, one quarter. |
| Price book entry | Standard Price Book | 1,200 USD for Term Quarterly. The price book already exists. The bundle adds the entry. |

## Units of Measure

Unit of measure classes and units load in Draft status.

   
| Unit | Class | Class Type | Conversion Factor |
| --- | --- | --- | --- |
| Node Hours | Processing Time | Usage | 60 |
| DB Storage (PB) | Storage Volume | Usage | 0.000001 |
| USD | Currency | Currency | 1 |

## Usage Resources and Policies

Usage resources and product usage resources load in Draft status. Both resources are effective January 1, 2025.

  
| Usage Resource | Code | Default Unit |
| --- | --- | --- |
| Computation Time | UR-CPUTIME\_SAMPLE | Node Hours |
| Database Storage | UR-DATASTORAGE\_SAMPLE | DB Storage (PB) |

These policies are included with the product usage resources.

 
| Policy | Sample Value |
| --- | --- |
| Usage resource billing policy | Monthly Total (sum, monthly) and Monthly Peak (peak, monthly) |
| Rating frequency policy | Rate Usage Monthly, with a 5-day rating delay |
| Usage overage policy | Charge Overage |
| Applied to the product | Rate Usage Monthly, Charge Overage, and Monthly Total |

## Grants and Rate Card

Product usage grants and rate card entries load in Draft status. Grant drawdown order is Expiring First.

  
| Usage Resource | Monthly Grant | DB Base Rate Card |
| --- | --- | --- |
| Computation Time | 0 Node Hours | 0.004 USD, negotiable |
| Database Storage | 5 PB | 10 USD, negotiable |

DB Base Rate Card is a base rate card, effective January 1, 2025, and linked to the Standard Price Book.

#### See Also

- [Configure Usage Management Records](https://help.salesforce.com/s/articleView?id=ind.um_configure_usage_records.htm&type=5&language=en_US)
- [Create Usage-Based Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_simple_products.htm&language=en_US&type=5)
- [Rate Cards and Rate Card Entries](https://help.salesforce.com/s/articleView?id=ind.rm_rate_cards_and_rate_card_entries.htm&type=5&language=en_US)