---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 048230668729561cb122ea394b4f592e23264230d64e911b99e113e9b383e1c1
title: Change Order Summary Submit Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_om_actions_change_order_summary_submit.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_change_order_summary_submit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05b8bf1b341d1a6fb6f288bf7c0ca3f3374e2a405560a58648fcf2ac886969ed
description: In Salesforce Order Management, submit the requested changes to an order summary, including item, delivery group, tax, and adjustment changes. This action is available in flows running API version 67.0 and later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Change Order Summary Submit Action

In Salesforce Order Management, submit the requested changes to an order summary, including item, delivery group, tax, and adjustment changes. This action is available in flows running API version 67.0 and later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Salesforce Order Management add-on. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **Order Management** category, and search for **Change Order Summary Submit**.

Set Input Values

Use values from earlier in the flow to set the inputs.

 
| Input Parameter | Description |
| --- | --- |
| **Change Order Adjustment Group Summaries Input** | A collection of order adjustment group summary changes to submit. Each record contains the details for one adjustment group change. |
| **Change Order Delivery Group Summaries Input** | A collection of order delivery group summary changes to submit. Each record contains the details for one delivery group change. |
| **Change Order Item Adjustment Line Summaries Input** | A collection of order item adjustment line summary changes to submit. Each record contains the details for one adjustment line change. |
| **Change Order Item Summaries Input** | A collection of order item summary changes to submit. Each record contains the details for one item change. |
| **Change Order Item Tax Line Item Summaries Input** | A collection of order item tax line item summary changes to submit. Each record contains the details for one tax line item change. |
| **Change Order Reference Number** | The reference number of the change order associated with the order summary. |
| **Change Reason** | The reason for the requested changes to the order. |
| **Order Summary** | The order summary record to submit changes for. |
| **Order Summary ID** | Required. The ID of the order summary record to submit changes for. |

Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Submit Change Order Summary Output** | The result of submitting the change order summary, including the change order ID and status. |

Usage

Use this action to submit changes to an order summary after previewing them with the Change Order Summary Preview action. The action processes changes to items, delivery groups, taxes, and adjustments.

- Use a Change Order Summary Preview action first to preview the expected results of the changes.
- Display the preview output for the user to review before submitting.
- When the user verifies the expected results, pass the same input to this action to submit the changes.