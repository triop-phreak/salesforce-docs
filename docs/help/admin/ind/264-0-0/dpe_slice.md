---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea392fae435378656ff8744f446435caf7be33fca7d82314aa97d846cead30aa
title: Slices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_slice.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_slice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dd397bd13f0fd0989ee14fd8b0839b45ed2b8a3034607ff9854ef68b523e475
description: Slice nodes help you retain fields that you require in subsequent nodes. You can use the multiple slice nodes to create subsets of fields from one source node. Each slice node lets you remove fields from any previously created nodes.
products:
  - Cross Cloud
release: "264"
---
# Slices

Slice nodes help you retain fields that you require in subsequent nodes. You can use the multiple slice nodes to create subsets of fields from one source node. Each slice node lets you remove fields from any previously created nodes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

After you select a source node, select the fields that you want to keep. The fields that you don't select are dropped from the dataset created by the slice node and the dropped fields aren't available to use in nodes that use the slice node as source.

![Slice node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/data_processing_engine_slice.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_example.png)

Example An append type node named Location contains the City, State, and Country fields from the Contact object and the Account object. If you don't need the Country field in subsequent nodes, in the slice node, select City and State. The Country field is automatically dropped.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_example.png)

Example A formula type node uses fields from multiple objects to calculate the annual commission for sales reps. After the formula node, you can add a slice node to drop fields that were used in the formula but aren't required in subsequent nodes.