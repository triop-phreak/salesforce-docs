---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b1457c8c5b948045b79bc065f4e8f3be7a0eb4616da844074b89d8196d9213d
title: Find Routes with Fewest Splits Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_om_actions_find_routes_fewest_splits.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_find_routes_fewest_splits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1ac2075fa8b2112605c14d2a262fa01ea9cb2c9e9b5bb9f77dab307402897ae
description: In Salesforce Order Management, evaluate ordered product quantities against available inventory to determine the smallest combination of locations that can fulfill the order. If multiple combinations of the minimum number of locations can fulfill the order, the action returns multiple options. Optionally, you can specify a maximum allowable number of locations. By default, the action runs up to 1,000,000 times, stopping when it hits 10,000 results.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Find Routes with Fewest Splits Action

In Salesforce Order Management, evaluate ordered product quantities against available inventory to determine the smallest combination of locations that can fulfill the order. If multiple combinations of the minimum number of locations can fulfill the order, the action returns multiple options. Optionally, you can specify a maximum allowable number of locations. By default, the action runs up to 1,000,000 times, stopping when it hits 10,000 results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Salesforce Order Management add-on. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **Order Management** category, and search for **Find Routes With Fewest Splits**.

Set Input Values

Use values from earlier in the flow to set the inputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.006802721088434%">
          <col style="width:82.99319727891157%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d330064e89">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d330064e92">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d330064e89 ">
              <strong class="uicontrol">Order Routing Minimize Shipments Input</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330064e92 ">
              <p>This input is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_find_routes_with_fewest_splits.htm" target="_blank">ConnectApi.FindRoutesWithFewestSplitsInputRepresentation</a>.</p>
              <p>The
                <strong class="uicontrol">locationAvailableInventory</strong> field is a list of Apex-defined
                variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_location_availability.htm" target="_blank">ConnectApi.LocationAvailabilityInputRepresentation</a>. Each
                of the variables represents a fulfillment location to consider and includes these
                fields:
              </p>
              <ul>
                <li><strong class="uicontrol">externalReferenceId</strong> — External reference ID of the
                  inventory location.</li>
                <li><strong class="uicontrol">quantity</strong> — Available quantity of the product.</li>
                <li><strong class="uicontrol">stockKeepingUnit</strong> — Stock Keeping Unit (SKU) of the
                  product.</li>
              </ul>
              <p>The <strong class="uicontrol">maximumNumberOfSplits</strong> field is the maximum
                allowable number of shipment splits. The action doesn’t return routing options
                that involve more than this number of splits.</p>
              <p>Each split represents an
                additional shipment. Specifying a maximum of 0 returns only locations that can
                fulfill the entire order in a single shipment. A maximum of 1 returns combinations
                of locations that can fulfill the order in one or two shipments, and so
                on.</p>
              <p>The <strong class="uicontrol">orderedQuantities</strong> field is a list of
                Apex-defined variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_quantity_with_sku.htm" target="_blank">ConnectApi.QuantityWithSkuInputRepresentation</a>. Each of
                the variables represents an ordered product quantity to fulfill, and includes
                these fields:</p>
              <ul>
                <li><strong class="uicontrol">quantity</strong> — Ordered quantity of the product.</li>
                <li><strong class="uicontrol">stockKeepingUnit</strong> — SKU of the product.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Store Output Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.513134851138354%">
          <col style="width:82.48686514886164%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d330064e181">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d330064e184">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d330064e181 ">
              <strong class="uicontrol">Order Routing Minimize Shipments Output</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330064e184 ">
              <p>This output is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_find_routes_with_fewest_splits_output.htm" target="_blank">ConnectApi.FindRoutesWithFewestSplitsOutputRepresentation</a>, which contains
                the sets of fulfillment locations that meet the requirements.</p>
              <p>The variable has one
                field: <strong class="uicontrol">targetLocations</strong>. This field is a list of Apex-defined
                variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_available_location_output.htm" target="_blank">ConnectApi.AvailableLocationOutputRepresentation</a>, each of which
                represents a set of fulfillment locations that can combine to fulfill the ordered
                products.</p>
              <p style="margin-bottom:0;">Each of the variables includes one field:
                <strong class="uicontrol">locations</strong>. This field is a list of the locations in the
                set.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Usage

To set up the Order Routing Minimize Shipments Input:

- Use Assignment elements to set the **externalReferenceId**, **quantity**, and **stockKeepingUnit** field values on one or more **ConnectApi.LocationAvailabilityInputRepresentation** variables.
- Use Assignment elements to set the **quantity** and **stockKeepingUnit** field values on one or more **ConnectApi.QuantityWithSkuInputRepresentation** variables.
- Use an Assignment element to add the **ConnectApi.LocationAvailabilityInputRepresentation** variables to the **locationAvailableInventory** field on a **ConnectApi.FindRoutesWithFewestSplitsInputRepresentation** variable.
- Optionally, use an Assignment element to set the **maximumNumberOfSplits** field on the **ConnectApi.FindRoutesWithFewestSplitsInputRepresentation** variable.
- Use an Assignment element to add the **ConnectApi.QuantityWithSkuInputRepresentation** variables to the **orderedQuantities** field on the **ConnectApi.FindRoutesWithFewestSplitsInputRepresentation** variable.
- Use the **ConnectApi.FindRoutesWithFewestSplitsInputRepresentation** variable in the action input.

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")