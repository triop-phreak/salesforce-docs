---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3c4ccde250066944e959697702ee8720a5bd4afacd9f9482afb691339f17b80
title: Appends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_append.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_append.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bfb948454e4768f0ff0dbe1423f99fe856276024fd217ddac0ba303c6611e3a
description: Use the Append node to combine the data from two or more nodes. Add an append node to your Data Processing Engine definition when you need to consolidate data from different data sources or datasets into a single dataset for further processing, analysis, or reporting.
products:
  - Cross Cloud
release: "264"
---
# Appends

Use the Append node to combine the data from two or more nodes. Add an append node to your Data Processing Engine definition when you need to consolidate data from different data sources or datasets into a single dataset for further processing, analysis, or reporting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

You can append nodes that match these criteria.

- The field count in each source node must be the same.
- The fields names of each source node must be the same.
- The fields in each source node must be sequenced to ensure that the data types match.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_note.png)

Note An Append node can contain up to 200 fields from two or more source nodes.

If your source nodes don't match one or more of the criteria, select **Unique Source Nodes**. The result contains all the fields from all the selected source nodes.

![Append node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/data_processing_engine_append.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_example.png)

Example If you have two unique source nodes, such as Contacts and Account, you can append data from the Contact source node to the data from Account source node.