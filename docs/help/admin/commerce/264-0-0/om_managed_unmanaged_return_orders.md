---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87dde17d7fdba9755ee155daf6391c5164177d034906e23fde461b45cce56fd0
title: Managed and Unmanaged RMA Return Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_managed_unmanaged_return_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_managed_unmanaged_return_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c4a1b1bdd89ed2dcd50ca16490976fc3f4692682970e92f1151a09b016d0553
description: Return merchandise authorization (RMA) return orders support both managed and unmanaged orders, so whatever degree of service you provide for orders, you can still keep a tight level of control over returns and refunds.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Managed and Unmanaged RMA Return Orders

Return merchandise authorization (RMA) return orders support both managed and unmanaged orders, so whatever degree of service you provide for orders, you can still keep a tight level of control over returns and refunds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Salesforce D2C Commerce doesn’t include RMA functionality. It can process only simple returns.

Order Management sets the return order lifecycle type when you create a return order. The lifecycle type determines how you process the return order in Order Management.

- **Managed RMA Return Order**Managed RMA Return Order
    
    Create this return order type using the RMA Return Items flow. Processing for managed RMA return orders is automated using the flow.
- **Unmanaged RMA Return Order**
    
    Create this return order type from the Return Orders page. You must process unmanaged return orders manually.

The table illustrates the main differences between managed and unmanaged RMA return orders. You can associate return orders—both managed and unmanaged—only with managed order summaries.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35357e84">Managed RMA Return Orders</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35357e87">Unmanaged RMA Return Orders</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Managed RMA Return Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d35357e84 ">
            <p>When you complete a managed RMA return order, Order Management:</p>
            <ul>
              <li>Creates a change order</li>

              <li>Generates a credit memo and initiates a refund</li>

              <li>Updates the financial information on the Order Summary and associated
                objects</li>

              <li>Updates the order item quantities on the Order Summary and associated
                objects</li>

            </ul>
            <p>With a managed RMA return order:</p>
            <ul>
              <li>You can add and delete the Return Order and Return Order Line Item objects. You
                can’t directly add or delete the Return Order Item Adjustment or Return Order Item
                Tax objects.</li>

              <li>You can’t change the values in financial fields on any return order
                objects.</li>

              <li>You can change the values in these quantity fields on the Return Order Line Item object:<ul>
                  <li>Quantity Expected (changing the value in this field updates all financial
                    fields)</li>
                  <li>Quantity Received</li>
                  <li>Quantity Rejected</li>
                  <li>Reason for Rejection</li>
                </ul>
              </li>

              <li>You can’t change the value in the Quantity Returned field.</li>

              <li>You can move the return order status only from Activated to either Closed or
                Canceled.</li>

            </ul>
            <p style="margin-bottom:0;">You can enable canReduceShipping to allow RMA return orders to be adjusted
              throughout the return process. If an item adjustment is added to the shipping, the
              shipping item status is set to Fulfilled, and the quantity is set to 1. These values
              remain, even if all items in the Order Summary Delivery Group are ultimately
              returned. </p>
          </td>

          <td data-label="Unmanaged RMA Return Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d35357e87 ">
            <p>When you submit an unmanaged RMA return order, Order Management:</p>
            <ul>
              <li>Creates a change order</li>

              <li>Generates a credit memo and initiates a refund</li>

              <li>Doesn’t update the financial information on the Order Summary and associated
                objects</li>

              <li>Doesn’t update the order item quantities on the Order Summary and associated
                objects</li>

            </ul>
            <p>With an unmanaged RMA return order:</p>
            <ul>
              <li>You can add and delete the Return Order, Return Order Line Item, Return Order
                Item Adjustment, and Return Order Item Tax objects.</li>

              <li>You can change the value in financial fields on all return order objects.</li>

              <li>You can change the values in all quantity fields, but changing quantities
                doesn’t update any financial fields.</li>

              <li>You can move the return order from and to any status.</li>

            </ul>
            <p style="margin-bottom:0;">You can enable canReduceShipping to allow RMA return orders to be adjusted throughout the return
              process. If an item adjustment is added to the shipping, the shipping item status is
              set to Fulfilled, and the quantity is set to 1. These values remain, even if all
              items in the Order Summary Delivery Group are ultimately returned. </p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Choose a Return Type](https://help.salesforce.com/s/articleView?id=commerce.om_return_order_types.htm&release=264.0.0&type=5 "When processing a return, you can process a simple return and issue a refund or create a return order and return merchandise authorization.")
- [Create a Managed RMA Return Order](https://help.salesforce.com/s/articleView?id=commerce.om_create_a_managed_rma_return_order.htm&release=264.0.0&type=5 "Use the return management authorization (RMA) workflow to create a managed return for one or more order items that have been fulfilled and are associated with a managed order summary.")
- [Close a Managed RMA Return Order](https://help.salesforce.com/s/articleView?id=commerce.om_close_a_managed_rma_return_order.htm&release=264.0.0&type=5 "When you receive returned order items, you can close the return order and process a refund to the shopper or buyer.")
- [Create an Unmanaged RMA Return Order](https://help.salesforce.com/s/articleView?id=commerce.om_create_a_return_order.htm&release=264.0.0&type=5 "You can create an unmanaged RMA return order to manually track a return for one or more order items directly from the Order Summary page. You can create an unmanaged RMA return order only for items that are fulfilled and associated with a managed order summary.")
- [Submit an Unmanaged RMA Return Order](https://help.salesforce.com/s/articleView?id=commerce.om_submit_a_return_order.htm&release=264.0.0&type=5 "When you receive returned order items, you can submit the unmanaged RMA return order and process a payment refund to the shopper or buyer.")
- [Cancel a Managed or Unmanaged RMA Return Order](https://help.salesforce.com/s/articleView?id=commerce.om_cancel_managed_unmanaged_rma_return_order.htm&release=264.0.0&type=5 "If the shopper or buyer doesn’t return the expected items, you can cancel an RMA return order.")