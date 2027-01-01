---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aab6cd8322aa651d3a4568b8bf55153b585d549bcae77f35eefb79397797dc7
title: Recovery Cost Tracking for Repossession Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_recovery_cost_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_recovery_cost_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c18f355f95950fb3c413c477e627b4ff88e1e715ac37d857a73971730a3432a1
description: Capture the itemized costs of recovering a vehicle and roll them up to a total on the repossession item.
products:
  - Automotive
release: "264"
---
# Recovery Cost Tracking for Repossession Items

Capture the itemized costs of recovering a vehicle and roll them up to a total on the repossession item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

A specialist captures costs on Repossession Item Cost records tied to a repossession item. A Repossession Item Cost has a type, cost book, status, and total cost. It holds one or more cost-allocation line items that break the cost down: name, type, an optional cost book entry, product, and amount.

When the specialist selects a cost book entry, the wizard fills in the product and cost from that entry. The Repossession Item Cost's total cost sums its allocations automatically. The repossession item's total recovery cost, shown on the Collateral tab, sums all its Repossession Item Costs. The specialist submits all allocations on one Repossession Item Cost together in one operation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Creating individual Repossession Item Cost records isn't mandatory. As an alternative, if you prefer one figure, you can add a custom total-cost field and enter an amount directly.

To add costs, see [Add Recovery Costs to a Repossession Item](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_recovery_costs.htm&type=5&language=en_US).