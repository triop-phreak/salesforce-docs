---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b943813ea626a26c56bbbd0b141c91db92d4e859acc967f768206af6067f0f2
title: Data Drift in High-Frequency Data Graph Refreshes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_dg_data_drift.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_dg_data_drift.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 710a2bdaa99d503e4e5412c864e1d44f3e52cdb4a23a51ef965b4923f5c13f5b
description: When you refresh a data graph incrementally, the data graph can briefly differ from the source until the full rebuild reconciles them. We also refer to this as data drift.
products:
  - Data 360
release: "264"
---
# Data Drift in High-Frequency Data Graph Refreshes

When you refresh a data graph incrementally, the data graph can briefly differ from the source until the full rebuild reconciles them. We also refer to this as data drift.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

This happens when:

- A source record changes several times in a day, and the changes appear over several writes.
- A deleted or modified record stays in the data graph until the next full rebuild.
- Updated join keys produce mismatched or duplicate nodes until the records are reprocessed.
- An update for a deeper node arrives before its parent exists, so the child waits to match.

The scheduled daily full rebuild corrects each of these.