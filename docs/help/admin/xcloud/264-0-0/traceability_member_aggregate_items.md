---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 421c93672bb87628d38ff1a7832f753f5ad3219516d4d0329f51f3646ec00db2
title: Traceability with Rebate Member Aggregate Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/traceability_member_aggregate_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.traceability_member_aggregate_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63770b2bb84c73091f6efb09bdd354ddb9c99066150016973e9c0d37a822886c
description: Transaction journals are linked to rebate member product aggregates through the Rebate Member Aggregate Item. This linkage provides visibility into the origin of total quantities and transaction amounts.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Traceability with Rebate Member Aggregate Items

Transaction journals are linked to rebate member product aggregates through the Rebate Member Aggregate Item. This linkage provides visibility into the origin of total quantities and transaction amounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

Rebate Member Aggregate Item records are created only if the Generate Aggregate Items parameter is set to true. The default value is false. The following data processing engines generate Rebate Member Aggregate Items when the paraneter is true:

- Aggregate by Account
- Aggregate by Product and Member
- Ship and Debit Program Aggregate using Member
- Year over Year Growth Aggregate using Member
- Process Per Transaction using Member
- Account Hierarchy Aggregate using Member

## How the Parameter Works

- When set to true: Rebate Member Aggregate Item records are generated, providing traceability from transaction journals to Rebate Member Aggregate Items to product aggregates. Use this for debugging, but note that it generates large volumes of records and can affects data pipeline and storage limits.
- When set to false: Rebate Member Aggregate Item records aren't generated, preventing excessive system write-back during high-volume processing. Product Aggregate and Rebate Member Product Aggregate records are always created, and payouts can still be calculated, but traceability is limited to transaction journals to product aggregates.

![The Generate Aggregate Items input variable in a DPE.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/generate_aggregate_items.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note Enable Generate Aggregate Items only for debug runs. Using it in regular runs can exhaust data pipeline and storage limits. When cloning a DPE, set the parameter to True in the cloned definition to generate Rebate Member Aggregate Item for debugging.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example Source Transactions and Aggregation: This example shows how transaction journals contribute to Rebate Member Aggregate Items and roll up into the Product Aggregate total.

  
| Transaction Journal (TJ) | Amount ($) | Rebate Member Aggregate Item (RMAI) |
| --- | --- | --- |
| TJ1 | 20,000 | RMAI 1 |
| TJ2 | 15,000 | RMAI 2 |
| TJ3 | 25,000 | RMAI 3 |

Product Aggregate Total: RMAI1 + RMAI2 + RMAI3 = 20,000 + 15,000 + 25,000 = $60,000

If Generate Aggregate Items is false, Rebate Member Aggregate Items aren't created, but the Product Aggregate total still calculates correctly.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example Rebate Scenarios: This example demonstrates how rebate payouts are calculated for general and growth-based rebates, using the Product Aggregate totals from the previous example. Traceability depends on whether Rebate Member Aggregate Items records are generated.

   
| Scenario | Rate | Calculation | Traceability |
| --- | --- | --- | --- |
| General Rebate | 5% | $60,000 × 5% = $3,000 | TJ links to Product Aggregate only if Generate Aggregate Items is false. TJ links through Rebate Member Aggregate Item to Product Aggregate if true. |
| Growth-Based Rebate | 30% | ($60,000 − $50,000) × 30% = $3,000 | TJ links to Product Aggregate only if Generate Aggregate Items is false. TJ links through Rebate Member Aggregate Item to Product Aggregate if true. |