---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8740c755a4a4afba8aeb546b2f0f118ea65fce3cf07f4090396cf4bbf8e92079
title: Data Graph Relationship Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_graph_relationship_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_relationship_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 863da7a4a39b6286f49d8d06e02673defa2eb7e3d58eea5bdf2157ab5a886246
description: The related-object selector shows the joining keys in parentheses next to each option. This selection determines which of three cases Data 360 treats the object as, and each case updates on its own rhythm during refresh. If a related node is empty even though both objects have data, check the joining keys first.
products:
  - Data 360
release: "264"
---
# Data Graph Relationship Types

The related-object selector shows the joining keys in parentheses next to each option. This selection determines which of three cases Data 360 treats the object as, and each case updates on its own rhythm during refresh. If a related node is empty even though both objects have data, check the joining keys first.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

  
| Relationship | Scenario | Refresh Behavior |
| --- | --- | --- |
| Child record (1:N) | Many related records belong to one primary record, such as orders for a person or line items for an order. | Attaches as soon as the parent is in the data graph. It appears on the next incremental write or event, and every full rebuild attaches the children that exist when it starts. |
| Shared lookup (N:1, foreign key to primary key) | Many primary records point at the same related record, such as many Sales Order Products pointing at one Product, or a Person Account pointing at one Household. | Applied by full rebuilds. A standard data graph on a full rebuild schedule keeps shared lookups current on every run, and a 30-minute or 1-hour standard data graph applies them on its daily full rebuild. |
| Peer match (N:N, foreign key to foreign key) | Two objects relate through matching fields that aren't a parent key. | Applied by full rebuilds on standard data graphs, and updated on each scheduled run of a full rebuild schedule. |
| Calculated insight or segment membership | You want a calculated insight or a segment membership object in the data graph. | Add it as a direct child of the primary object. It supplies a single result or membership value, so it doesn't take children of its own. |

New real-time data graphs are built on 1:1 and 1:N relationships, so the builder blocks a selection that would create a shared lookup (N:1). N:1 is also blocked from streaming data graphs. Existing real-time data graphs that already include a shared lookup continue to run; changes to the parent side of that relationship aren't immediately reflected.