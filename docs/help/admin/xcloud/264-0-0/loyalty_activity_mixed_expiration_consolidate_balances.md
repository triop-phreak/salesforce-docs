---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d70b4cd1eeca4db8a7a9a8e8b386c2202a9e5253864cbaf1d566c17d5a068eba
title: How Loyalty Management Consolidates Subcurrency Point Balances
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_activity_mixed_expiration_consolidate_balances.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_activity_mixed_expiration_consolidate_balances.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52297bc2e2f9a3bcf178799807862ba0d31857747ac2ead34ea502a1a5809678
description: When members transact, Loyalty Management uses Loyalty Aggregated Point Expiration Ledger records to consolidate point balances based on currency, subcurrency, and expiration date. The system performs real-time aggregation for all subtypes regardless of the settings on the Loyalty Management Settings page.
products:
  - Loyalty Management
release: "264"
---
# How Loyalty Management Consolidates Subcurrency Point Balances

When members transact, Loyalty Management uses Loyalty Aggregated Point Expiration Ledger records to consolidate point balances based on currency, subcurrency, and expiration date. The system performs real-time aggregation for all subtypes regardless of the settings on the Loyalty Management Settings page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

For subcurrencies with activity-based expiration, Loyalty Management assigns a distant placeholder expiration date, December 31, 2999, in aggregate ledger records. The system uses this date to consolidate point balances and standardize processing across activity-based and fixed-expiration subcurrencies.

To learn more about aggregated ledgers, see [Consolidation of Fixed-Type, Non-Qualifying Points for Expiration](https://help.salesforce.com/s/articleView?id=xcloud.consolidated_fixed_non_qualifying_points.htm&type=5&language=en_US).