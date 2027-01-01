---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a8c024247ac2773c5cfc2d923234bede7301198d7474a5507b49773a204411d
title: Why Does a Node Indicate That Removed Fields Are Referenced in a Node after the References Are Removed?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_removed_fields_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_removed_fields_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9744bf2925354a2c5288d819f7fbfa42a737127741118ba35e6d3497cdee25aa
description: When you remove fields from a node, ensure that the removed fields aren't referenced by any other node in the definition. The node in which you've already deleted references to the removed fields is used as a source by another node in which the removed fields are still referenced. To resolve this issue, go to the node in which you've deleted references to the removed fields. Next, find the nodes that use the current node as source and reference the removed field. Go to the nodes that still reference the removed fields, and then delete the references.
products:
  - Cross Cloud
release: "264"
---
# Why Does a Node Indicate That Removed Fields Are Referenced in a Node after the References Are Removed?

When you remove fields from a node, ensure that the removed fields aren't referenced by any other node in the definition. The node in which you've already deleted references to the removed fields is used as a source by another node in which the removed fields are still referenced. To resolve this issue, go to the node in which you've deleted references to the removed fields. Next, find the nodes that use the current node as source and reference the removed field. Go to the nodes that still reference the removed fields, and then delete the references.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_example.png)

Example

A definition uses Account as the source object and Account Revenue is one of the selected fields. The Annual Revenue field is referenced in a Filter node and is a selected field of a Join node that uses the Filter node as the data source. Here's how an admin can remove all references to the Account Revenue field from the data source node and the nodes that reference the field:

- Remove the field from the Account data source node.
- Remove the field from the Filter node.
- Remove the field from the selected fields list in the Join node.