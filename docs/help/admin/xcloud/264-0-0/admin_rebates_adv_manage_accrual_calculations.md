---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9494de4e1f6303125d77b98b2a7c8ded7e5515dacf5ef8174227035e48efdcc3
title: Use Data Processing Engine (DPE) for Accrual and Payout Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_manage_accrual_calculations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_manage_accrual_calculations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bca21062787dfbc003bb32825f8f1a82413e6915e02966ba4be6f6b24008b5c4
description: Clone and activate Data Processing Engine definitions to calculate accruals. Rebate and Accrual Management Advanced uses a coordinated sequence of six Data Processing Engine (DPE) definitions to move and calculate data between Salesforce Core and Data Cloud.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Use Data Processing Engine (DPE) for Accrual and Payout Calculations

Clone and activate Data Processing Engine definitions to calculate accruals. Rebate and Accrual Management Advanced uses a coordinated sequence of six Data Processing Engine (DPE) definitions to move and calculate data between Salesforce Core and Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

   
| Order | DPE Name | Functional Purpose | Business Example |
| --- | --- | --- | --- |
| 1 | Advanced Rebate and Accrual Pre-Processing - Rule Configuration | Maps your program rules (tiers, dates, anchors) into metadata that Data Cloud understands. | Converts your "Gold Tier" $5/unit rule into a Rule Meta record in Data Cloud. |
| 2 | Advanced Rebate and Accrual Pre-Processing - Data Preparation | Ingests raw data from Transaction Journals and Member records into the specific Data Lake Objects (DLO) used by the engine. | Pulls 1 million invoice records from the last week into the Input Ingest DLO. |
| 3 | Accrual and Payout Engine - Delta Calculation | Compares the current run with the previous run based on specific benefit dates to identify which new or modified records are eligible for calculation. | Identifies that a partner added 50 more units to an existing invoice since yesterday's run. |
| 4 | Accrual and Payout Engine - Rule Processing | Executes the actual financial calculations to generate accruals and payouts for the qualified transactions. It qualifies transactions against tiers (Retroactive or Stepped) and calculates the projected amount. | Applies a $5 rate to 1,000 units because the member just crossed the 5,000-unit threshold. |
| 5 | Advanced Rebate and Accrual Post-Processing - Source Generation | Aggregates the calculated results and writes them back from Data Cloud to Salesforce Core. | Syncs a total liability of $5,000 back to the Accrual Source record in Salesforce Core. Also syncs the corresponding payout amount to the Payout Source record. |
| 6 | Advanced Rebate and Accrual Post-Processing - Status Update | Closes accrual and payout periods once the period end date has passed and updates record status and the last calculation date. | Moves a January Accrual Period to 'Closed' so the Finance team can finalize the P&L. |

The Advanced engine uses a set of Stage Data Lake Objects (DLOs) in Data Cloud to manage accuracy during mid-period changes and ensure correct calculations across runs. For a complete list of DLOs used by the engine and their purpose, see [Data Lake Objects in Rebate and Accrual Management Advanced](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_dlos.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note If Data Cloud was active in your org before you enabled Rebate and Accrual Management Advanced, update the Data Cloud Salesforce Connector permission set to grant Read access to all Rebate objects before running the DPE definitions.