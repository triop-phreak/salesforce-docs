---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67239c56df4c09b3663a97faa5a4ca7814c76b024664f861fbd949c23a1f6902
title: Swap, Upgrade, and Downgrade Amendments Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_swap_upgrade_downgrade_important_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_swap_upgrade_downgrade_important_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2c9b38d92fc32aa1f30e428d745cc41756d34e27ee7b348bbb4254cd45cbb3f
description: Familiarize yourself with the requirements and restrictions for processing swaps, upgrades, and downgrades as specialized types of amendments. Understanding these constraints ensures accurate lifecycle management and prevents transaction errors during asset modification.
products:
  - Revenue Cloud
release: "264"
---
# Swap, Upgrade, and Downgrade Amendments Considerations

Familiarize yourself with the requirements and restrictions for processing swaps, upgrades, and downgrades as specialized types of amendments. Understanding these constraints ensures accurate lifecycle management and prevents transaction errors during asset modification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Amendment Restrictions and Compatibility

Review these critical limitations before processing a swap, upgrade, or downgrade transaction.

- Rollback Limitations: You can’t roll back swap transactions.
- Product Restrictions: You can’t swap, upgrade, or downgrade the following asset types
    - Ramp or group ramp assets.
    - Expired assets.
    - Usage-Based assets.
    - Derived Price products.
- Feature Incompatibility: The swaps feature doesn’t function with Dynamic Revenue Orchestration.