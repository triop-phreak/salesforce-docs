---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 043e28d4490809190348475dd3688457341e908865941eda6633904a10bfd431
title: Considerations to Disable Traceability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_considerations_disable_traceability.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_considerations_disable_traceability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c336e97725b2e0be24c1e4ee0fedf98d03d8fb92c6638d5260d471f11dfe47e7
description: Learn how to manage unprocessed redemption records and understand the impact of disabling traceability on existing records.
products:
  - Loyalty Management
release: "264"
---
# Considerations to Disable Traceability

Learn how to manage unprocessed redemption records and understand the impact of disabling traceability on existing records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Advanced</td></tr></tbody></table>

- If there are any unprocessed traceable redemption transactions, run the Map Traceable Points for Redemption Transactions invocable action before you disable traceability.
- Before you disable the global traceability setting for currencies with a specific expiration model, deselect the Allow Ledger Tracing checkbox on every currency record that uses that model. For example, before you disable Point Tracing for Fixed Duration Currencies, deselect Allow Ledger Tracing for each currency that use the fixed-duration expiration model.
- After you disable traceability, Loyalty Management no longer uses subtype information to process records. All existing points with subcurrencies are treated as the base currency.