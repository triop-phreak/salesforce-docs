---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad9920c13cc1ac933330137fe7265abfe6c7bfaa168cc91fee770caacc20af92
title: Create an Invoice from Change Orders Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_om_actions_create_invoice_from_change_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_invoice_from_change_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa2b6d313daea6d5d3658c91c840353933f1897250de44fcaf65bd36df5fcb81
description: In Salesforce Order Management, create an invoice to represent the charges for one or more change orders. Create invoices for change orders that increase order amounts, such as return fees. When you ensure the refund for a return, include the invoices for the associated return fees in the input.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create an Invoice from Change Orders Action

In Salesforce Order Management, create an invoice to represent the charges for one or more change orders. Create invoices for change orders that increase order amounts, such as return fees. When you ensure the refund for a return, include the invoices for the associated return fees in the input.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Salesforce Order Management add-on. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **Order Management** category, and search for **Create an Invoice from Change Orders**.

## Set Input Values

Use values from earlier in the flow to set the inputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.006802721088434%">
          <col style="width:82.99319727891157%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d313802e82">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d313802e84">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d313802e82 "><strong class="uicontrol">Create Invoice From Change Order Input</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d313802e84 ">
              <p>Required. This input is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_create_invoice_from_change_orders.htm" target="_blank">ConnectApi.CreateInvoiceFromChangeOrdersInputRepresentation</a>. It has two
                fields.</p>
              <p>The <strong class="uicontrol">changeOrderIds</strong> field is a list of IDs of the
                change orders to create an invoice for.</p>
              <p style="margin-bottom:0;">The
                <strong class="uicontrol">orderSummaryId</strong> field is the ID of the order summary
                associated with the change orders.
              </p>
            </td>
          </tr>
        </tbody>
      </table>

## Store Output Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.513134851138354%">
          <col style="width:82.48686514886164%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d313802e125">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d313802e128">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d313802e125 ">
              <strong class="uicontrol">Invoice Output</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d313802e128 ">
              <p>This value is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_change_orders_invoice_output.htm" target="_blank">ConnectApi.ChangeOrdersInvoiceOutputRepresentation</a>. It has three
                fields.</p>
              <p>The <strong class="uicontrol">errors</strong> field is a list of Apex-defined
                variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_error_response.htm" target="_blank">ConnectApi.​ErrorResponse</a> containing any
                errors that were returned.</p>
              <p>The <strong class="uicontrol">invoiceId</strong> field contains
                the ID of the created invoice.</p>
              <p style="margin-bottom:0;">The <strong class="uicontrol">success</strong> field
                indicates whether the transaction was successful.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create Return Order Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_return_order.htm&release=264.0.0&type=5 "In Salesforce Order Management, create a return order and return order items for order items belonging to an order summary. You can add return fees for any of the order items.")
- [Return Order Items Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_return_return_order_items.htm&release=264.0.0&type=5 "In Salesforce Order Management, process one or more return order line items belonging to a return order. This action creates a change order record for the returned items and makes the processed return order line items read-only. You can include return order fees associated with the return order line items. If you do, a change order record is created for the return fees. If a processed return order line item has a remaining expected quantity, the action creates a separate return order line item representing that quantity.")
- [Ensure Refunds Async Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_ensure_refunds_async.htm&release=264.0.0&type=5 "In Salesforce Order Management, ensure refunds for a credit memo or excess funds by sending a request to a payment provider. This action inserts a background operation into an asynchronous job queue and returns the ID of that operation so you can track its status. Payment gateway responses appear in the payment gateway log and don’t affect the background operation status.")
- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")