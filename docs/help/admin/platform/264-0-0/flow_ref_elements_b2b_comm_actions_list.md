---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cbc60bed13ae0a96c02a7ab386cea4e8aa4b40997085211bb630ca3336db68b
title: B2B Commerce Checkout Flow Core Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_b2b_comm_actions_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64cb997fb2dea2a94447b48c0a83bf03e5dbb87e5164730a23b4dd5894aaa4bb
description: The B2B Commerce Checkout Flow provides several core actions for implementing a successful checkout process within your Commerce org. To add one of these actions to your flow, add an Action element. Then select the B2B Commerce category, and search for the appropriate action.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# B2B Commerce Checkout Flow Core Actions

The B2B Commerce Checkout Flow provides several core actions for implementing a successful checkout process within your Commerce org. To add one of these actions to your flow, add an Action element. Then select the **B2B Commerce** category, and search for the appropriate action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

These actions use Apex-defined input and output variables that map to input and output classes in the Apex `ConnectApi` namespace. For more information on using Apex-defined variables in flows, see [Considerations for the Apex-Defined Data Type](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_apex_data_type.htm&release=264.0.0&type=5 "Understand these considerations when you’re building flows that include an Apex-defined data type.").

- **[Activate Order Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_activate_order.htm&release=264.0.0&type=5)**  
    In a B2B Commerce Checkout flow, activate a Salesforce standard draft order.
- **[Calculate Cart Promotions Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_calculate_cart_promotions.htm&release=264.0.0&type=5)**  
    In a B2B Commerce Checkout flow, request a full calculation of all line items in the cart that have a promotion.
- **[Calculate Cart Shipment Costs Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_calculate_cart_shipment.htm&release=264.0.0&type=5)**  
    In a B2B Commerce Checkout flow, request the shipping costs of all line items within the cart.
- **[Calculate Cart Taxes Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_calculate_cart_taxes.htm&release=264.0.0&type=5)**  
    In a B2B Commerce Checkout flow, request a tax cost calculation for all line items within the cart.
- **[Cancel Cart Async Operation Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_cancel_cart_async_operation.htm&release=264.0.0&type=5)**  
    In a B2B Commerce Checkout flow, cancel the current checkout so the user can return to an unlocked cart. This operation automatically runs when cart changes are invoked, such as add to cart.
- **[Cart to Order Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_cart_to_order.htm&release=264.0.0&type=5)**  
    In a B2B Commerce Checkout flow, create a Salesforce standard order in draft mode.
- **[Check Cart Inventory Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_check_cart_inventory.htm&release=264.0.0&type=5)**  
    In a B2B Commerce Checkout flow, request a full inventory availability check of all line items in the cart.
- **[Checkout Session Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_checkout_session_action.htm&release=264.0.0&type=5)**  
    In a B2B Commerce Checkout flow, get or create a checkout session, and return the ID of the session to the caller.
- **[Price Cart Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_price_cart.htm&release=264.0.0&type=5)**  
    In a B2B Commerce Checkout flow, request a reprice of all line items in a cart.
- **[Update Checkout Session Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_b2b_comm_actions_update_checkout_session_action.htm&release=264.0.0&type=5)**  
    In a B2B Commerce Checkout flow, the Update Checkout Session action updates the checkout session state if the current state matches the expected state. This action provides consistency during checkout handling and guarantees that if two browsers attempt to update the state, one succeeds and the other fails validation.

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")