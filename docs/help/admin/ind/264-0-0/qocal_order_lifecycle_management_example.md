---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db918ae13c10dc6923c0d01cda9ad6097a43c69b967ec160eedd94f35950fc45
title: Order Lifecycle States and Transitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_order_lifecycle_management_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_order_lifecycle_management_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 383e9b8a091cd01750045ab964c68f999bf8bffe3f5dbc5c1d4e12086aa41e42
description: Familiarize yourself with the specific states and transitions used to manage an order through its lifecycle. Use this example and the accompanying object state definitions to configure valid status changes and establish clear fulfillment milestones in your Salesforce org.
products:
  - Revenue Cloud
release: "264"
---
# Order Lifecycle States and Transitions

Familiarize yourself with the specific states and transitions used to manage an order through its lifecycle. Use this example and the accompanying object state definitions to configure valid status changes and establish clear fulfillment milestones in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Order Lifecycle Diagram

![A diagram that shows object status values and valid object status transitions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_order_lifecycle.png)

Review these specific transition rules from the diagram.

- The status changes from Submitted to Processing.
- The status changes from Processing to either Fulfilled or Rejected.
- The status doesn’t change from Rejected or Fulfilled.

To implement this example order lifecycle, create an object state definition and then add these object state values and object state transitions.

## Object State Values

To implement this lifecycle, create an object state definition and add these values.

 
| Order Status and Object State Value | Description |
| --- | --- |
| Draft | The order is being created. |
| Ready to Submit | The order is ready for submission or approval. |
| Submitted | The order is submitted and is ready for processing. |
| Processing | The order is being processed. |
| Rejected | The order is rejected, or there’s an error during processing. |
| Fulfilled | The order is fulfilled. |

## Object State Transitions

Define these transitions to control the movement between states.

  
| Object State Transition Name | From State | To State |
| --- | --- | --- |
| Draft\_to\_ReadytoSubmit | Draft | Ready to Submit |
| ReadytoSubmit\_to\_Draft | Ready to Submit | Draft |
| ReadytoSubmit\_to\_Submitted | Ready to Submit | Submitted |
| Submitted\_to\_Processing | Submitted | Processing |
| Processing\_to\_Rejected | Processing | Rejected |
| Processing\_to\_Fulfilled | Processing | Fulfilled |