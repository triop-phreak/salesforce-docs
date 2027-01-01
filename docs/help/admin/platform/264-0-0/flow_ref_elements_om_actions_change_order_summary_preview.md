---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1ebbe162eeaab2bbf7810e81f15c74212df378c986fd0a90ac95bf786250816
title: Change Order Summary Preview Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_om_actions_change_order_summary_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_change_order_summary_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 824f55e5c17cc373bf09daed41fc7584e514e690af1e39a0c1dbdc12bf60a3b1
description: In Salesforce Order Management, preview the requested changes to an order summary without submitting them. Use this action to review changes before submitting. This action is available in flows running API version 67.0 and later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Change Order Summary Preview Action

In Salesforce Order Management, preview the requested changes to an order summary without submitting them. Use this action to review changes before submitting. This action is available in flows running API version 67.0 and later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Salesforce Order Management add-on. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **Order Management** category, and search for **Change Order Summary Preview**.

Set Input Values

Use values from earlier in the flow to set the inputs.

 
| Input Parameter | Description |
| --- | --- |
| **Change Order Adjustment Group Summaries Input** | A collection of order adjustment group summary changes to preview. Each record contains the details for one adjustment group change. |
| **Change Order Delivery Group Summaries Input** | A collection of order delivery group summary changes to preview. Each record contains the details for one delivery group change. |
| **Change Order Item Adjustment Line Summaries Input** | A collection of order item adjustment line summary changes to preview. Each record contains the details for one adjustment line change. |
| **Change Order Item Summaries Input** | A collection of order item summary changes to preview. Each record contains the details for one item change. |
| **Change Order Item Tax Line Item Summaries Input** | A collection of order item tax line item summary changes to preview. Each record contains the details for one tax line item change. |
| **Change Order Reference Number** | The reference number of the change order associated with the order summary. |
| **Change Reason** | The reason for the requested changes to the order. |
| **Order Summary** | The order summary record to preview changes for. |
| **Order Summary ID** | Required. The ID of the order summary record to preview changes for. |

Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Preview Change Order Summary Output** | The preview result of the requested change order summary, including estimated impacts before submission. |

Usage

Use this action to preview the expected results of changes to an order summary before submitting them.

- In a flow for modifying order summaries, use this action to display the expected results for the user to review before executing the changes.
- When the user verifies the expected results, pass the same input to a Change Order Summary Submit action.
- The preview includes estimated impacts for item changes, delivery group changes, tax changes, and adjustment changes.