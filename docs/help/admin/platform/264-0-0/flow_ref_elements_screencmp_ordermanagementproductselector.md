---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 099dbdffa0bd25b117725b0c9e036fd2b02f8be25ae13e5893310bab2ff826e4
title: Product Selector Screen Input Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_screencmp_ordermanagementproductselector.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_ordermanagementproductselector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f5940dd8d30eb3ea51890a68400d1564e09775bceb3c3f8327698afd136bc8c
description: In Order Management, let users select which fields show in columns during product selector for various transaction types, such as returns or exchanges.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Product Selector Screen Input Component

In Order Management, let users select which fields show in columns during product selector for various transaction types, such as returns or exchanges.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Configure the Order Management Product Selector Component

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note This screen component requires [Lightning runtime](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_runtime.htm&language=en_US).

Set the product fields by using data in the flow.

 
| Attribute | Description |
| --- | --- |
| Configure Columns | Required. Select up to ten columns to display. |
| Order Product Summaries | Required. A collection of product summaries. |
| Selected Order Product Summaries | Required. The subset collection of product summaries being changed. |
| Selected Order Summary | Required. The order summary that the product summaries belong to. |
| Transaction Type | Optional. The type of transaction. Valid values are Cancel, RMS, Return, Reship, Discount, and Exchange. |

## Attributes to Output

 
| Attribute | Description |
| --- | --- |
| Order Product Summaries | A collection of product summaries. |
| Selected Order Summary | The selected order summary. |
| Selected Order Product Summaries | The subset collection of product summaries being changed. |
| Transaction Type | The type of transaction. |