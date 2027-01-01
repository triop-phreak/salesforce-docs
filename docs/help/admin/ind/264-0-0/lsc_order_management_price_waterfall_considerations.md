---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0c3e067c1f08ede130df96918d30c675c9459128f1777e7489af7795d749914
title: Price Waterfall Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_price_waterfall_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_price_waterfall_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 320e865eceaa2e1814f694814aa1af2f0eba121d4a91677bb696eeedcdea5b6b
description: Review these considerations before you configure Price Waterfall and Price Waterfall Persistence.
products:
  - Life Sciences
release: "264"
---
# Price Waterfall Considerations

Review these considerations before you configure Price Waterfall and Price Waterfall Persistence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Configure Open and Closed Quote Statuses first.

If both the Open Quote Statuses and Closed Quote Statuses fields are empty, no waterfall data syncs to an iPad, even with Price Waterfall turned on. Include every active quote status that your org uses—including custom statuses—in either list. Enter status values that exactly match the picklist values on your Quote object, including capitalization. If the popover opens but appears empty, see [Order Management Troubleshooting](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_troubleshooting.htm&release=264.0.0&type=5 "Use this table to resolve common issues with Order Management.").

Balance retention against storage.

Caching waterfall data consumes on-device storage. Select longer retention so field reps can review historical quotes offline, at the cost of more storage. Select shorter retention to conserve storage, knowing reps lose access to older data offline sooner.

Understand what gets cleaned up automatically.

On each sync, the iPad removes waterfall data older than the configured retention period, data for quotes that aren't in a configured open or closed status, and draft waterfall data beyond the single most-recent entry per quote line item.