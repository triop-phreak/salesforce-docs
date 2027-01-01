---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f6ef80f8669c7527060d633d9d84478e515c86bd75ae53a2a7847728ba1ef018
title: ConnectApi.ReturnOrderLineItemFeeInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_return_order_line_item_fee.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_return_order_line_item_fee.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37c317d05bff94b80383991f119f9a11affc53c44367cadff097b77da9d1de88
description: Data for creating a ReturnOrderLineItem that represents a return fee.
---
# ConnectApi.ReturnOrderLineItemFeeInputRepresentation

Data for creating a ReturnOrderLineItem that represents a return fee.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d723969e28">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d723969e30">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d723969e32">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d723969e34">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d723969e36">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d723969e28 d723969e36" data-title="Property"><samp class="codeph apex_code">amount</samp></td>
              <td class="entry" headers="d723969e30" data-title="Type">Double</td>
              <td class="entry" headers="d723969e32" data-title="Description"><span class="ph" id="amount"><a name="amount"><!-- --></a>Value used to calculate the fee amount, as described by the <samp class="codeph apex_code">amountType</samp>. It must be a positive
                  value.</span></td>
              <td class="entry" headers="d723969e34" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d723969e28 d723969e36" data-title="Property">56.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d723969e28 d723969e36" data-title="Property"><samp class="codeph apex_code">amountType</samp></td>
              <td class="entry" headers="d723969e30" data-title="Type">String</td>
              <td class="entry" headers="d723969e32" data-title="Description">
                <span class="ph" id="amountType"><a name="amountType"><!-- --></a>Describes how the fee amount is calculated. It can have one of these
                  values:</span><a name="amountTypeValues"><!-- --></a>
                <ul class="ul bulletList" id="amountTypeValues">
                  <li class="li">
                    <samp class="codeph apex_code">AmountTaxOnly</samp>—Value of <samp class="codeph apex_code">amount</samp> is the tax-only adjustment only.
                    Available in version 65.0 and later.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">AmountWithTax</samp>—Value of <samp class="codeph apex_code">amount</samp> is the fee amount, including tax.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">AmountWithoutTax</samp>—Value of
                    <samp class="codeph apex_code">amount</samp> is the fee amount, not
                    including tax. Tax is calculated on the value and added.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">Percentage</samp>—Value of <samp class="codeph apex_code">amount</samp> is a percentage. To determine the fee
                    amount, <samp class="codeph apex_code">amount</samp> is divided by 100, and
                    then multiplied by the TotalPrice and TotalTaxAmount of the associated
                    OrderItemSummary, prorated for the quantity being returned.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">PercentageGross</samp>—Value of
                    <samp class="codeph apex_code">amount</samp> is a percentage. To determine
                    the fee amount, <samp class="codeph apex_code">amount</samp> is divided by
                    100, and then multiplied by the TotalLineAmountWithTax of the associated
                    OrderItemSummary, prorated for the quantity being returned.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">ProductOnly</samp>—Value of <samp class="codeph apex_code">amount</samp> is the product-only adjustment only.
                    Available in version 65.0 and later.
                  </li>

                </ul>
              </td>
              <td class="entry" headers="d723969e34" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d723969e28 d723969e36" data-title="Property">56.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d723969e28 d723969e36" data-title="Property"><samp class="codeph apex_code">description</samp></td>
              <td class="entry" headers="d723969e30" data-title="Type">String</td>
              <td class="entry" headers="d723969e32" data-title="Description"><span class="ph" id="description"><a name="description"><!-- --></a>Description of the fee.</span></td>
              <td class="entry" headers="d723969e34" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d723969e28 d723969e36" data-title="Property">56.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d723969e28 d723969e36" data-title="Property"><samp class="codeph apex_code">product2Id</samp></td>
              <td class="entry" headers="d723969e30" data-title="Type">String</td>
              <td class="entry" headers="d723969e32" data-title="Description"><span class="ph" id="product2Id"><a name="product2Id"><!-- --></a>ID of the product representing the fee.</span></td>
              <td class="entry" headers="d723969e34" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d723969e28 d723969e36" data-title="Property">56.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d723969e28 d723969e36" data-title="Property"><samp class="codeph apex_code">reason</samp></td>
              <td class="entry" headers="d723969e30" data-title="Type">String</td>
              <td class="entry" headers="d723969e32" data-title="Description"><span class="ph" id="reason"><a name="reason"><!-- --></a>Reason for the fee. The value must match an entry in the ReturnOrderLineItem
                  object’s ReasonForReturn picklist.</span></td>
              <td class="entry" headers="d723969e34" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d723969e28 d723969e36" data-title="Property">56.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.ReturnOrderInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_return_order.htm "Data for creating a ReturnOrder and ReturnOrderLineItems.")
- [createReturnOrder(returnOrderInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ReturnOrder_static_methods.htm#apex_ConnectAPI_ReturnOrder_createReturnOrder_1 "Create a ReturnOrder and ReturnOrderLineItems for items belonging to an OrderSummary.")
- [ConnectApi.ReturnOrderLineItemInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_return_order_line_item.htm "Data for creating a ReturnOrderLineItem for an order item being returned, including data to create ReturnOrderLineItems representing any return fees associated with it.")