---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d69d72cfee65d6d0d2d057955d060110e90748fa682f52cb0bd6f391cd9847f
title: Flows, Apex Triggers, and Validation Rules Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_flows_apex_triggers_and_validation_rules_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_flows_apex_triggers_and_validation_rules_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f90c4cb0c3238cd15a44e91f791146d8c446f2534744dae3406aedf1970458db
description: Understand how Revenue Cloud handles internal saves, asynchronous orchestration, and context definition mappings so your synchronous automations don't cause data corruption, record locking, or failed transactions.
products:
  - Revenue Cloud
release: "264"
---
# Flows, Apex Triggers, and Validation Rules Considerations

Understand how Revenue Cloud handles internal saves, asynchronous orchestration, and context definition mappings so your synchronous automations don't cause data corruption, record locking, or failed transactions.

## Objects and Fields Protected During Active Transactions

To prevent transaction conflicts, don't modify these objects or system-managed fields using synchronous after-save flows or Apex triggers during active Revenue Cloud processes.

  
| Object or Component | Restricted Operations and Protected Fields | Impact of Customizing |
| --- | --- | --- |
| Quote and Quote Line Item | Avoid overwriting Quantity, End Quantity, Billing Frequency, Subscription Term, or field-amendment-tracked fields during save or reprice passes. | Outdated values overwrite user edits on the second internal save during renewal repricing. Updating tracked fields before pricing creates zero-quantity child Quote Line Detail records. |
| Quote Line Detail and Order Item Detail | Avoid triggering auto-reprice flows or recursive trigger handlers on detail records during Opportunity-to-Quote sync. | Duplicate Quote Line Details, Order Product Details, and downstream Invoice Lines are created. |
| Order and Order Item | Avoid running custom Quote-to-Order mapping flows or invoking Create Contract From Quote on already-activated orders. | Invalid calculation status errors occur, order creation is blocked, or updates fail when attempting to modify the read-only Contract ID field on activated orders. |
| Asset, Asset Action, Asset Action Source, and Asset State Period | Avoid aggregating values into existing Asset State Period records, altering ramp or segment identifiers, or running custom assetization flows alongside standard orchestration. | Continuous asset state period validation fails, Asset Action Source creation is blocked, and Asset Quantity becomes outdated. Concurrency conflicts can also occur with an error indicating that assets are already processed for the order. |
| Sales Transaction Context and AppUsageAssignment | Avoid overriding standard OpportunityLineItemId mappings or creating AppUsageAssignment records with SfContracts instead of RevenueLifecycleManagement. | Opportunity Line Item creation is blocked when cloning ramp segments. Additionally, a mismatched AppUsageType causes amendment and contract generation errors. |

## Invalid Quote Reference SOQL Diagnostic Check

Quote-to-Opportunity sync can stop responding when Quote.IsSyncing stays true while Start Sync or Stop Sync fails, or when Opportunities can't close. Run this SOQL query to find invalid SyncedQuoteId references where the target Quote was deleted or disconnected.

```
SELECT Id, Name, SyncedQuoteId, StageName
FROM Opportunity
WHERE SyncedQuoteId != null
  AND SyncedQuoteId NOT IN (SELECT Id FROM Quote)
```

## Predeployment Test Patterns for Customizations

Run these test scenarios in a sandbox before deploying custom flows, triggers, or validation rules to production.

- To test multi-pass repricing and sync, update a Quote Line Item quantity on a renewal or amendment quote while Opportunity sync is active, run **Reprice All**, and verify that custom triggers and flows don't revert the Quantity field or create duplicate Quote Line Detail records.
- To test zero-quantity and full-discount handling, reduce amendment lines to a quantity of 0 or (-1) and apply 100% discounts to confirm that custom flows and validation rules don't create unlinked detail lines or trigger a FIELD\_INTEGRITY\_EXCEPTION error.
- To test end-to-end order activation and assetization, activate an order containing standalone and ramped items, then run an Amend and Cancel transaction to verify that Asset Action Source records are created, Asset State Period records remain continuous, and no row-locking or CPU limit exceptions occur.