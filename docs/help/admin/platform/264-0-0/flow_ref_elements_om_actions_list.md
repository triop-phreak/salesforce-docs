---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95cd42ea78990037b91c8be654caebd9a4ab8f3fe8508cae7924ff3b2f4343a1
title: Salesforce Order Management Flow Core Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_om_actions_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9210258e915a8a6724cb344860cf24dc04e2df83dda18c64b3896a32fa5f6e55
description: Salesforce Order Management provides several core actions for implementing order management functionality in flows. To add one of these actions to your flow, add an Action element. Then select the Order Management category, and search for the appropriate action.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Salesforce Order Management Flow Core Actions

Salesforce Order Management provides several core actions for implementing order management functionality in flows. To add one of these actions to your flow, add an Action element. Then select the **Order Management** category, and search for the appropriate action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Salesforce Order Management add-on. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

These actions use Apex-defined input and output variables that map to input and output classes in the Apex ConnectApi namespace. For more information on using Apex-defined variables in flows, see [Considerations for the Apex-Defined Data Type](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_apex_data_type.htm&release=264.0.0&type=5 "Understand these considerations when you’re building flows that include an Apex-defined data type.").

- **[Add Order Item Summary Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_add_ois.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, add up to 100 order product summaries to an order summary. This action creates a change order record, an order product record, and an order product summary record. It also creates any supporting adjustment, tax, and summary records.
- **[Adjust Order Item Summaries Preview Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_adjust_ois_preview.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, preview the expected results of adjusting the price of one or more order product summaries on an order summary, without running the adjustment. You can only apply a discount, not an increase. The output of this action contains the values that would be set on the change orders created by submitting the proposed adjustment.
- **[Adjust Order Item Summaries Submit Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_adjust_ois_submit.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, adjust the price of one or more order product summaries on an order summary. You can only apply a discount, not an increase. This action creates one or more change order records.
- **[Authorize Payment Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_authorize_payment.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, authorize a payment on a credit card. You can include details for a new credit card or reference an existing payment method.
- **[Cancel Fulfillment Order Item Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_cancel_fo_item.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, cancel fulfillment order products from a fulfillment order. You can cancel more than one product and specify a quantity to cancel for each of them. This action doesn’t cancel the associated order product summaries, it only reduces their allocated quantities. Usually, you reallocate the canceled quantities to a new fulfillment order.
- **[Cancel Order Item Summaries Preview Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_cancel_ois_preview.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, preview the expected results of canceling one or more order product summaries from an order summary without running the cancel. The output of this action contains the values that would be set on the change order created by submitting the proposed cancel.
- **[Cancel Order Item Summaries Submit Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_cancel_ois_submit.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, cancel one or more order product summaries from an order summary. This action creates a change order record.
- **[Change Order Summary Preview Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_change_order_summary_preview.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, preview the requested changes to an order summary without submitting them. Use this action to review changes before submitting. This action is available in flows running API version 67.0 and later.
- **[Change Order Summary Submit Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_change_order_summary_submit.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, submit the requested changes to an order summary, including item, delivery group, tax, and adjustment changes. This action is available in flows running API version 67.0 and later.
- **[Confirm Held Fulfillment Order Capacity Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_confirm_held_fo_capacity.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, confirm held fulfillment order capacity at one or more locations. This action decreases a location’s held capacity and increases its assigned fulfillment order count. Confirm held capacity when you assign a fulfillment order to a location.
- **[Create Credit Memo Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_credit_memo.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, create a credit memo to represent the refund for one or more change orders associated with an order summary.
- **[Create Fulfillment Order Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_fulfillment_order.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, create one or more fulfillment orders and fulfillment order products for an order delivery group summary, which defines a recipient and delivery method. You specify the order product summaries to fulfill and the fulfillment locations to handle them. If you specify multiple fulfillment locations, a fulfillment order is created for each one.
- **[Create Fulfillment Orders Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_fulfillment_orders.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, create fulfillment orders and fulfillment order products for multiple order delivery group summaries, each of which defines a recipient and delivery method. You specify the order product summaries to fulfill and the fulfillment locations to handle them. If you specify multiple fulfillment locations for one order delivery group summary, a fulfillment order is created for each one.
- **[Create an Invoice from Change Orders Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_invoice_from_change_orders.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, create an invoice to represent the charges for one or more change orders. Create invoices for change orders that increase order amounts, such as return fees. When you ensure the refund for a return, include the invoices for the associated return fees in the input.
- **[Create Invoice from Fulfillment Order Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_invoice_from_fo.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, create an invoice for a fulfillment order that doesn’t have one.
- **[Create Order Payment Summary Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_op_summary.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, create an order payment summary for a payment authorization or payments that use the same payment method and are attached to the same order summary.
- **[Create Order Summary Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_order_summary.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, create an order summary based on an order. That order is considered the original order for the order summary. Subsequent change orders that apply to the order summary are also represented as order records.
- **[Create Return Order Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_return_order.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, create a return order and return order items for order items belonging to an order summary. You can add return fees for any of the order items.
- **[Ensure Funds Async Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_ensure_funds_async.htm&release=264.0.0&type=5)**  
    Ensure funds for an invoice, and apply them to the invoice. Optionally, apply the funds in a defined sequence. If needed, capture authorized funds by sending a request to a payment provider. This action inserts a background operation into an asynchronous job queue and returns the ID of that operation so you can track its status. Payment gateway responses appear in the payment gateway log and don’t affect the background operation status.
- **[Ensure Refunds Async Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_ensure_refunds_async.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, ensure refunds for a credit memo or excess funds by sending a request to a payment provider. This action inserts a background operation into an asynchronous job queue and returns the ID of that operation so you can track its status. Payment gateway responses appear in the payment gateway log and don’t affect the background operation status.
- **[Find Routes with Fewest Splits Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_find_routes_fewest_splits.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, evaluate ordered product quantities against available inventory to determine the smallest combination of locations that can fulfill the order. If multiple combinations of the minimum number of locations can fulfill the order, the action returns multiple options. Optionally, you can specify a maximum allowable number of locations. By default, the action runs up to 1,000,000 times, stopping when it hits 10,000 results.
- **[Find Routes with Fewest Splits Using OCI Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_find_routes_fewest_splits_oci.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, this core action finds the minimum number of fulfillment locations needed to complete an order by evaluating inventory availability across locations. When multiple combinations of locations can fulfill the order, this action returns multiple routing options. To limit the number of returned options, specify a maximum number of allowed location splits.
- **[Get Fulfillment Order Capacity Values Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_get_fo_capacity_values.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, get information about the current fulfillment order capacity of one or more locations.
- **[Hold Fulfillment Order Capacity Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_hold_fo_capacity.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, hold capacity to process fulfillment orders at one or more locations. This action increases a location’s held capacity. Hold capacity when you plan to assign a fulfillment order to a location.
- **[Order Routing Rank by Average Distance Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_order_routing_rank_average_distance.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, calculate the average distance from sets of inventory locations to an order recipient, and return the sets sorted by that average distance. Use this action to compare the average shipping distances for different sets of locations that can fulfill an order.
- **[Release Held Fulfillment Order Capacity Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_release_held_fo_capacity.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, release held fulfillment order capacity at one or more locations. This action decreases the held capacity of a location without increasing the assigned fulfillment order count. Use this action when canceling a fulfillment order assignment to free up capacity at one or more locations.
- **[Return Order Item Summaries Preview Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_return_ois_preview.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, preview the expected results of a simple return of one or more order product summaries from an order summary without running the return. The output of this action contains the values that would be set on the change order created by submitting the proposed return.
- **[Return Order Item Summaries Submit Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_return_ois_submit.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, return one or more order product summaries from an order summary. This action is a simple return that creates a change order but not a return order.
- **[Return Order Items Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_return_return_order_items.htm&release=264.0.0&type=5)**  
    In Salesforce Order Management, process one or more return order line items belonging to a return order. This action creates a change order record for the returned items and makes the processed return order line items read-only. You can include return order fees associated with the return order line items. If you do, a change order record is created for the return fees. If a processed return order line item has a remaining expected quantity, the action creates a separate return order line item representing that quantity.

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")