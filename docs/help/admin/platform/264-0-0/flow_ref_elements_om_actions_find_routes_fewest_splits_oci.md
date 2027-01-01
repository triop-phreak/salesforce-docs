---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8971157eeb6d53818d7faeac5b66c335e77129aff160d5dd05a1e6f128833bea
title: Find Routes with Fewest Splits Using OCI Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_om_actions_find_routes_fewest_splits_oci.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_find_routes_fewest_splits_oci.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 139ea5297cd2a85cafdaacdf1a73fe9ef1e7ca82a8b9c3acb18e006032825987
description: In Salesforce Order Management, this core action finds the minimum number of fulfillment locations needed to complete an order by evaluating inventory availability across locations. When multiple combinations of locations can fulfill the order, this action returns multiple routing options. To limit the number of returned options, specify a maximum number of allowed location splits.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Find Routes with Fewest Splits Using OCI Action

In Salesforce Order Management, this core action finds the minimum number of fulfillment locations needed to complete an order by evaluating inventory availability across locations. When multiple combinations of locations can fulfill the order, this action returns multiple routing options. To limit the number of returned options, specify a maximum number of allowed location splits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Salesforce Order Management add-on. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

This action combines the Omnichannel Inventory Get Availability action and the Order Management Find Routes with Fewest Splits action. Instead of calling Get Availability and including the output in the Find Routes with Fewest Splits input, call this action and specify a location or location group to fulfill each ordered product.

By default, this action runs up to 1,000,000 times, stopping when it hits 10,000 results. This action handles the inventory check.

In Flow Builder, add an Action element to your flow. Select the **Order Management** category, and search for **Find Routes With Fewest Splits Using OCI**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Set the flow’s runtime API version to 54.0 or later.

Set Input Values

Use values from earlier in the flow to set the inputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.006802721088434%">
          <col style="width:82.99319727891157%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28046e99">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28046e102">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28046e99 ">
              <strong class="uicontrol">Find Routes With Fewest Splits Using OCI Input</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28046e102 ">
              <p>This input is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_find_routes_with_fewest_splits_using_o_c_i.htm" target="_blank">ConnectApi.FindRoutesWithFewestSplitsUsingOCIInputRepresentation</a>.</p>
              <p>The
                <strong class="uicontrol">findRoutesWith​FewestSplits​UsingOCIInputs</strong> field is a
                list of Apex-defined variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_find_routes_with_fewest_splits_group_using_o_c_i.htm" target="_blank">ConnectApi.FindRoutesWithFewest​SplitsGroupUsingOCI​InputRepresentation</a>.
                Each of the variables represents one order and includes these fields:
              </p>
              <ul>
                <li><strong class="uicontrol">excludeLocations</strong> —List of locations to exclude from the
                  routing calculations.</li>

                <li><strong class="uicontrol">maximumNumberOfSplits</strong> —Maximum allowable number of
                  shipment splits. The action doesn’t return routing options that involve more
                  than this number of splits. <p>Each split represents an additional shipment.
                    Specifying a maximum of 0 returns only locations that can fulfill the entire
                    order in a single shipment. A maximum of 1 returns combinations of locations
                    that can fulfill the order in one or two shipments, and so on.</p>
                </li>

                <li><strong class="uicontrol">orderedItems</strong> —A list of Apex-defined variables of class
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_find_routes_with_fewest_splits_using_o_c_i_item.htm" target="_blank">ConnectApi.FindRoutesWithFewestSplitsUsingOCIItemInputRepresentation</a>.
                  Each of the variables represents an ordered product quantity to fulfill and a
                  location or location group, and includes these fields:<ul>
                    <li><strong class="uicontrol">locationGroup​Identifier</strong> —External reference ID of
                      the inventory location or location group.</li>

                    <li><strong class="uicontrol">quantity</strong> —Ordered quantity of the product.</li>

                    <li><strong class="uicontrol">stockKeepingUnit</strong> —Stock Keeping Unit (SKU) of the
                      product.</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Store Output Values

Use output values later in the flow.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.513134851138354%">
          <col style="width:82.48686514886164%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28046e195">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28046e198">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28046e195 ">
              <strong class="uicontrol">Find Routes With Fewest Splits Using OCI Output</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28046e198 ">
              <p>This output is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_find_routes_with_fewest_splits_using_o_c_i_output.htm" target="_blank">ConnectApi.FindRoutesWithFewestSplitsUsingOCIOutputRepresentation</a>, which
                contains inventory availability data and the sets of fulfillment locations that meet
                the requirements.</p>
              <p>The variable has one field: <strong class="uicontrol">results</strong>. This
                field is a list of Apex-defined variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_find_routes_with_fewest_splits_with_inventory_output.htm" target="_blank">ConnectApi.FindRoutesWithFewestSplitsWithInventoryOutputRepresentation</a>,
                each of which represents the output for one order, and includes these fields:</p>
              <ul>
                <li><strong class="uicontrol">inventory</strong> —Inventory availability data for the location
                  groups and locations specified in the input.</li>

                <li><strong class="uicontrol">targetLocations</strong> —A list of Apex-defined variables of
                  class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_available_location_output.htm" target="_blank">ConnectApi.AvailableLocationOutputRepresentation</a>, each
                  of which represents a set of fulfillment locations that can combine to fulfill
                  the ordered products. Each of the variables includes one field
                  <strong class="uicontrol">locations</strong>. This field is a list of the locations in the
                  set.
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Usage

To set up the Find Routes With Fewest Splits Using OCI Input:

- Use assignment elements to set the values for the **locationGroup​Identifier**, **quantity**, and **stockKeepingUnit** field values on one or more ConnectApi.FindRoutesWithFewestSplitsUsingOCIItemInputRepresentation variables.
- Use assignment elements to add the ConnectApi.FindRoutesWithFewestSplitsUsingOCIItemInputRepresentation variables to the **orderedItems** field on a ConnectApi.FindRoutesWithFewest​SplitsGroupUsingOCI​InputRepresentation variable.
- Optionally, use an assignment element to set the value for the **maximumNumberOfSplits** field on the ConnectApi.FindRoutesWithFewest​SplitsGroupUsingOCI​InputRepresentation variable.
- Use an assignment element to add the ConnectApi.FindRoutesWithFewest​SplitsGroupUsingOCI​InputRepresentation variable to the **findRoutesWith​FewestSplits​UsingOCIInputs** field on a ConnectApi.FindRoutesWithFewestSplitsUsingOCIInputRepresentation variable.
- Repeat steps 1–4 for each order that you want to include in the action, adding the inputs to the same ConnectApi.FindRoutesWithFewestSplitsUsingOCIInputRepresentation variable.
- Use the ConnectApi.FindRoutesWithFewestSplitsUsingOCIInputRepresentation variable in the action input.