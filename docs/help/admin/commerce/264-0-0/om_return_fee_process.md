---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb2aed90ac63ea6cc8d21337d9a778f341083bddbc1520e8a135aad060c18627
title: Return and Cancel Fee Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_return_fee_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_return_fee_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65c6d5c141d95cf0914597b59ae786d401b9dbdb518d2d7f7614e1412ad7a5f6
description: To charge a fee on a return order line item during an RMA return, include the fee when creating the return order and process it when returning the return order line item. To charge a fee on a simple return or cancel, include it when submitting the return or cancel.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Return and Cancel Fee Processes

To charge a fee on a return order line item during an RMA return, include the fee when creating the return order and process it when returning the return order line item. To charge a fee on a simple return or cancel, include it when submitting the return or cancel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note The standard return, RMA, and cancel flows support fees.

Return fees are turned on by default, but they can be disabled in the flows. In the flows you can also set defaults for amount or percent, fee amount, and reason code. You can also set defaults in the flow variables in flow builder. While these defaults are set in the flows, they can be modified when a flow is executed.

To allow return or cancel fees, you create one or more fee products, and then implement processes as described in this topic.

## Return Order Fee Process

1. When creating a return order, specify one or more fees. The input for an item to return includes an optional list of fees to apply to that item. Each fee input includes these values:
    
    - Amount
    - Amount Type (specifies whether Amount is a value including tax, a value excluding tax, or a percentage of the returned item’s price and tax)
    - Description
    - ID of the return fee product associated with the fee
    - Reason (from the Reason for Return values for return order line items)
    
    Each return fee input generates a return order line item of type Fee representing that return fee. The Quantity Expected that you specify for the associated returned item is also assigned to the return fee.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)
    
    Note At this point, the return order line item representing the fee doesn’t have a corresponding order item. Returning the associated return order line item triggers creation of an order item for the fee.
2. When you return a return order line item, include a list of the return order line items representing the fees associated with the returned item. For each fee, you specify the quantity returned and the quantity to cancel, matching the values specified for the returned item. Including the fees creates these records in addition to a change order for the returned item:
    
    - An order item for each fee, with status Fulfilled
    - A change order combining the returned quantities of the fees
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)
        
        Note The change order for the fees has a positive amount. The change order for the returned item has a negative amount.
    
    Returning a partial quantity of a return order line item fee has these effects.
    - When the fee amount is a fixed value, the charged amount is prorated based on the fraction of the expected quantity being returned. For example, if the fee amount is $10 and the expected quantity is 2, returning quantity 1 triggers a charge of $5.
    - The return order line item representing the fee becomes read-only, and a split return order line item is created for the remaining fee quantity. This behavior is the same as for partial returns of order items.
    - Split fee quantities aren’t connected to the order item’s return order line item quantities. You’re responsible for tracking them. If you don’t return some quantity of a fee, that portion of the fee isn’t charged.
3. Create a credit memo based on the change order for the returned item and an invoice based on the change order for the return fees.
4. When you ensure the refund, include both the credit memo and the invoice in the input.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)
    
    Note The amount of the fee invoice can’t exceed the amount to be refunded.

## Simple Return or Cancel Fee Process

1. When previewing or submitting a simple return or cancel, specify one or more fees. Each item input includes an optional list of fees to apply to that item. Each fee input includes these values:
    - Amount
    - Amount Type (specifies whether Amount is a value including tax, a value excluding tax, or a percentage of the returned or canceled item’s price and tax)
    - Description
    - ID of the return fee product associated with the fee
    - Reason (from the Reason values for order product summary changes)For a simple return or cancel, the fee is applied to the returned or canceled item quantity. The fee doesn’t have a quantity.
2. Submitting the simple return or cancel creates a change order for the returned or canceled items and a change order for the fees. Create a credit memo based on the change order for the returned or canceled items and an invoice based on the change order for the fees.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)
    
    Note The change order for the returned or canceled items has a negative amount. The change order for the fees has a positive amount.
3. When you ensure the refund, include both the credit memo and the invoice in the input.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)
    
    Note The amount of the fee invoice can’t exceed the amount to be refunded.

#### See Also

- [Flow Core Action for Order Management: Create Return Order](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_return_order.htm&type=5&language=en_US)
- [Flow Core Action for Order Management: Return Return Order Items](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_return_return_order_items.htm&type=5&language=en_US)
- [Flow Core Action for Order Management: Ensure Refunds Async](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_ensure_refunds_async.htm&type=5&language=en_US)
- [Charge Return and Cancel Fees](https://help.salesforce.com/s/articleView?id=commerce.om_charge_return_fees.htm&release=264.0.0&type=5 "You can charge fees for an order item being returned or canceled. Create one or more products to represent the fees, then implement a return or cancel process that handles them.")
- [Create Return and Cancel Fee Products](https://help.salesforce.com/s/articleView?id=commerce.om_create_return_fee_products.htm&release=264.0.0&type=5 "For each type of fee that you want to charge, create a product record and one price book entry for each supported currency. The actual price doesn’t matter, because you specify the fee amount when you create a return order or process a simple return or cancel.")