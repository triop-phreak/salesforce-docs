---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1878ceec5ec216499c2ab0accfcb481649e6ed08f7d5eda72b39c8e57a389139
title: Pause and Resume a Flow After a Data Processing Engine Definition Is Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_platform_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_platform_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e522aaab331ff9d422809aa82b4a0110333e21cd781be8a65d4e97ae6a72a8d7
description: You can design a flow that has elements that are dependent on the results written back by a Data Processing Engine definition that's run in the same flow. Pause a flow using a Wait element when the definition is running and resume the flow after the run is complete.
products:
  - Cross Cloud
release: "264"
---
# Pause and Resume a Flow After a Data Processing Engine Definition Is Run

You can design a flow that has elements that are dependent on the results written back by a Data Processing Engine definition that's run in the same flow. Pause a flow using a Wait element when the definition is running and resume the flow after the run is complete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

Use the Batch Job Status Change Event to resume a flow after a Data Processing Engine definition run is complete. You can use the event fields to specify the conditions to resume the flow.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_important.png)

Important The event is created after the associated Data Processing Engine definition is run in the flow.