---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12902b1509d4281db0192ea684d24cb1476dc2a319d3c6e9926275d222c20d7d
title: Simulation and Execution of Price Protection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/simulation-execution-pp.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.simulation-execution-pp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e6e41586081f4ca5339693fea052c575d975849c8694523a61f12a5d1fa93c4
description: Price Protection allows channel managers, vendors, and OEMs to assess the effects of price changes on their partners, products, and inventory. By providing visualization, pre-execution assessments, and a detailed audit trail, this feature ensures transparency and accuracy in managing price adjustments and their financial implications.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Simulation and Execution of Price Protection

Price Protection allows channel managers, vendors, and OEMs to assess the effects of price changes on their partners, products, and inventory. By providing visualization, pre-execution assessments, and a detailed audit trail, this feature ensures transparency and accuracy in managing price adjustments and their financial implications.

## Visualization of Impact

- Allows manufacturers to input old and new prices to visualize the impact of changes.
- Identifies partners, products, and inventory quantities affected by the price change.

## Pre-Execution Assessment

- Enables assessment of total inventory quantity and the corresponding credit or debit amounts.
- Allows simulation of impacts before executing a price adjustment.

## Audit Trail

Tracks key details for transparency:

- Partners affected
- Inventory quantities held by these partners
- Price points and dollar values affected

## Calculation of Payable Amount

Automated Calculation: Determines payouts due to or from partners based on inventory quantities in stock and new versus previous pricing.

Manual and Automated Adjustments: Supports both manual triggering of price protection and automated flows for calculations.

## Warnings and Notifications

- Displays notifications if claims are pending or POS is on hold.
- Recommends completing these tasks before executing a price adjustment.

- **[Simulate and Execute Price Protection](https://help.salesforce.com/s/articleView?id=xcloud.simulate-execute-pp.htm&release=264.0.0&type=5)**  
    Manage end-to-end price change detection and execution to ensure accurate Price Protection for partner-held inventory, including the creation of PPE and PPELI records and generation of partner claims..
- **[Enhance Price Protection with Current PUI Updates](https://help.salesforce.com/s/articleView?id=xcloud.chrm_price_protection_pui_updates.htm&release=264.0.0&type=5)**  
    The Create, Update or Delete PPE/PPELI based on product-detected price changes DPE automatically refreshes partner inventory with every execution, using the latest PUI snapshot. This eliminates grace period delays, provides immediate updates, and helps warnings clear sooner for smoother claim processing. Additionally, the reconciliation process now includes in-transit quantities for more accurate reporting.
- **[View Rebate Claims in Partner Site](https://help.salesforce.com/s/articleView?id=xcloud.chrm-pp-view-rebate-claim.htm&release=264.0.0&type=5)**  
    Configure and verify access to Price Protection entities within the Salesforce partner portal and enable the display of rebate claims using a customizable record list.