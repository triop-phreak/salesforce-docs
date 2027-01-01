---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c57745e749ec47d3a745738aed44cc135206289459ab97dfb5e3cb88d561411e
title: Empty Related Nodes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_dg_empty_related_nodes.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_dg_empty_related_nodes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e91c47dc26b0d208f012270525c2e6ae88bf6fba5cf3667b3c3daac7d7e26e8e
description: The data graph tree shows your plan, and a node is empty until a write stores data for it.
products:
  - Data 360
release: "264"
---
# Empty Related Nodes

The data graph tree shows your plan, and a node is empty until a write stores data for it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

Check in this order:

1. The relationship in parentheses is the join that you intended.
2. The write path applies to that kind of relationship. Shared lookups and peer matches arrive on a full rebuild.
3. The parent record exists in the data graph when the child is applied.
4. For same-batch records, the children are within three levels of the parent, or you send the parent first.
5. Calculated insights and segment membership are direct children of the primary object and have no children of their own.
6. The object is internal or accelerated. External and federated objects arrive on a full rebuild.
7. For real-time data graphs, the source is Web SDK, Ingest API, or CRM for overlay updates. Other sources arrive on the 30-minute background write.
8. A delete or an older lakehouse row isn't the cause. See [Data Graph Refresh Process](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_refresh_process.htm&release=264.0.0&type=5 "Refresh writes data into a data graph. Learn what each write path writes, when new records and deletes appear, and why temporary differences occur.").

If none of these apply, contact Salesforce Customer Support.