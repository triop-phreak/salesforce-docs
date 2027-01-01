---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48a184c8c3aa073eee6977dd565fb030e025d30f97ee2e87845a5b41061125f0
title: DRO & Legacy OM Co-Existence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_dro_legacy_om_co_existence.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_dro_legacy_om_co_existence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5327a29bdadd7aafb910dde03f88f91c4f630ddb93ad63f29ccd40666d2358b
description: Show that orders fulfilled by DRO and a legacy OM+ system create a unified but distinguishable asset view for a single customer.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DRO & Legacy OM Co-Existence

Show that orders fulfilled by DRO and a legacy OM+ system create a unified but distinguishable asset view for a single customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

Create two separate orders: For the same customer, create and submit two orders that use different pricelists for routing:

- Order A: Use a DRO-specific pricelist to order an internet bundle.
- Order B: Use a legacy pricelist to order a Personal Security offer.

- View Unified Assets:
- After fulfilling both the orders, go to the customer's account.
- The assets from both orders (the internet Bundle and the Personal Security offer) now co-exist in the same list.

- Distinguish Asset Origin:
- Open each new asset.