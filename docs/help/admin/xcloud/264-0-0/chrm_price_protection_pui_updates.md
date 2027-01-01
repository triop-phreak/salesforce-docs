---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ae06c98b18011e2d20b2dc20f7fb1dbe9a9790917445e8859a6e2d11e32780c
title: Enhance Price Protection with Current PUI Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_price_protection_pui_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_price_protection_pui_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6987e132733d47b43840b7933457ddf8771318f0a6529a27896b1ebdbe3b910
description: The Create, Update or Delete PPE/PPELI based on product-detected price changes DPE automatically refreshes partner inventory with every execution, using the latest PUI snapshot. This eliminates grace period delays, provides immediate updates, and helps warnings clear sooner for smoother claim processing. Additionally, the reconciliation process now includes in-transit quantities for more accurate reporting.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Enhance Price Protection with Current PUI Updates

The Create, Update or Delete PPE/PPELI based on product-detected price changes DPE automatically refreshes partner inventory with every execution, using the latest PUI snapshot. This eliminates grace period delays, provides immediate updates, and helps warnings clear sooner for smoother claim processing. Additionally, the reconciliation process now includes in-transit quantities for more accurate reporting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with Price Protection enabled.</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example This example demonstrates two scenarios where a back-dated transaction affects Price Protection calculations: A back-dated sale that impacts remaining quantity and a back-dated status change that resolves a warning.

Initial Setup (September 5)  
| Condition | Details |
| --- | --- |
| Partner Unsold Inventory (PUI) | PUI-1 exists for Product A with an original quantity of 100. |
| Rebate Program | RP-1 is active and configured with a 20-day transaction grace period. |
| Price Protection DPE Run | On September 5, the DPE runs and creates a Price Protection Execution Line Item (PPELI) linked to PUI-1, showing 100 remaining units. |

On September 6, a back-dated debit of 20 units (dated September 2) is recorded. When the Price Protection DPE runs on September 7, the outcome depends on the grace period configuration.

Scenario 1: Remaining Quantity Update   
| Aspect | Past Behavior (With 20-Day Grace Period) | Present Behavior (Immediate Update) |
| --- | --- | --- |
| Transaction Type | Debit of 20 units (dated September 2) | Debit of 20 units (dated September 2) |
| DPE Run Date | September 7 | September 7 |
| Grace Period Handling | Change fell within the 20-day grace period. Update was deferred. | Grace period ignored. Update applied immediately. |
| PPELI Remaining Quantity | Stayed 100 until September 22. | Updated immediately to 80. |
| Outcome | Deferred update reflected after grace period. | Immediate update showing current quantity. |

Scenario 2: Warning Resolution   
| Aspect | Past Behavior (With 20-Day Grace Period) | Present Behavior (Immediate Update) |
| --- | --- | --- |
| Initial Status | PUI-1 was flagged with a warning due to an On-Hold status. | Same initial status. |
| Back-Dated Transaction | Status resolved on September 6 (dated September 2). | Status resolved on September 6 (dated September 2). |
| DPE Run Date | September 7 | September 7 |
| Warning Behavior | Warning flag remained true until September 22. | Warning flag cleared immediately. |
| Outcome | Deferred resolution after grace period. | Immediate flag clearance. |

Summary Comparison   
| Action on September 6 (dated September 2) | Past Behavior (20-Day Grace) | Present Behavior (Immediate Update) |
| --- | --- | --- |
| Debit 20 units from PUI | Remaining quantity stayed 100 until September 22. | Remaining quantity updated to 80 on September 7. |
| Resolve On-Hold status | Warning flag persisted until September 22. | Warning flag cleared on September 7. |