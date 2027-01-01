---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a238306a8238eab3fb84c98e7879a5f83c20b551c3f17de71052289af7b2513
title: Composite Writebacks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_composite.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_composite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64d293af7b7608887d14c3fba0f5e239b060f91fe8b82e166e6aae00e0283699
description: Use the composite writeback node to consolidate related records from one or more writeback object nodes, so you can write back all the interrelated records together to the target object.
products:
  - Cross Cloud
release: "264"
---
# Composite Writebacks

Use the composite writeback node to consolidate related records from one or more writeback object nodes, so you can write back all the interrelated records together to the target object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

Start the composite writeback flow by adding a composite writeback node from the node canvas. Configure the composite writeback node by adding one or more writeback nodes with related records. You can add writeback nodes at multiple levels of hierarchy; the writeback nodes at the first, second, third, and fourth level of hierarchy in the composite writeback flow are referred to as Level 1, Level 2, Level 3, and Level 4 nodes, respectively.

Keep in mind these considerations when you configure the composite writeback node.

- A writeback node can only be used once within a composite writeback node.
- You can add one or more Level 1 writeback nodes in the composite writeback flow. Each Level 1 node can have up to three levels of child writeback nodes.
- All child writeback nodes are deleted when you change or delete the parent writeback node.
- Specify the **Group By** field in the Level 1 nodes and the **Reference Field** value in the child writeback nodes. If you add more than one Level 1 writeback node, be sure to specify the Group By field for each Level 1 writeback node.
- Specify unique writeback sequence numbers for all writeback nodes in the definition, including the composite writeback nodes.
- Specify the same data type for all Level 1 writeback nodes in the composite writeback flow.
- Composite writeback is applicable only for the insert writeback operation.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_example.png)

Example

To write account details and related contacts together in the same transaction, add a composite writeback node (Account\_Contact\_CWB) to your Data Processing Engine definition. Add the Account object as the parent writeback node (Account\_WB) at Level 1 and Contact object as the child writeback node (Contact\_WB) at Level 2. Define the relationship between the Account and Contact objects in the Contact object's writeback node configuration using related field mapping.

![Sample composite writeback configuration showing data source nodes, writeback nodes, and a composite writeback node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/dpe_composite_wb_example1.png)