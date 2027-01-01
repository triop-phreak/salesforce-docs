---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f0e22e0fbb4eb5955ff0ab338db91b00058413ff4ffe167bc07e46fdb0c74dd
title: Get Fulfillment Order Capacity Values Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_om_actions_get_fo_capacity_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_get_fo_capacity_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99582e935b42101d550c965f8b7f25dcd071243d9d93dc5bcfa20cc6d1a1da56
description: In Salesforce Order Management, get information about the current fulfillment order capacity of one or more locations.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get Fulfillment Order Capacity Values Action

In Salesforce Order Management, get information about the current fulfillment order capacity of one or more locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Salesforce Order Management add-on. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **Order Management** category, and search for **Get Fulfillment Order Capacity Values**.

## Set Input Values

Use values from earlier in the flow to set the inputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.006802721088434%">
          <col style="width:82.99319727891157%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222856e82">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222856e84">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d222856e82 "><strong class="uicontrol">Get Fulfillment Order Capacity Values Input</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222856e84 ">
              <p>This input is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_get_f_o_capacity_values_request.htm" target="_blank">ConnectApi.GetFOCapacityValuesRequestInputRepresentation</a>, which includes
                this field:</p>
              <ul>
                <li><strong class="uicontrol">locationIds</strong> —List of IDs of the locations to get
                  fulfillment order capacity information for.</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

## Store Output Values

Use output values later in the flow.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.513134851138354%">
          <col style="width:82.48686514886164%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222856e113">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222856e115">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d222856e113 "><strong class="uicontrol">Get Fulfillment Order Capacity Values Output</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d222856e115 ">
              <p>This output is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_get_f_o_capacity_values_output.htm" target="_blank">ConnectApi.GetFOCapacityValuesOutputRepresentation</a>, which includes this field:</p>
              <ul>
                <li><strong class="uicontrol">locations</strong> —This field is a list of Apex-defined variables
                  of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_location_capacity_output.htm" target="_blank">ConnectApi.LocationCapacityOutputRepresentation</a>, each of which
                  includes these fields:<ul>
                    <li><strong class="uicontrol">assigned</strong> —Value of the location’s Assigned
                      Fulfillment Order Count.</li>
                    <li><strong class="uicontrol">capacity</strong> —Value of the location’s Fulfillment Order
                      Capacity. This property represents the location’s maximum capacity.</li>
                    <li><strong class="uicontrol">error</strong> —This field is an Apex-defined variable of
                      class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_error_response.htm" target="_blank">ConnectApi.ErrorResponse</a>, which includes these fields:<ul>
                        <li><strong class="uicontrol">errorCode</strong> —Error code, if the request returned an
                          error.</li>
                        <li><strong class="uicontrol">message</strong> —More error detail, if available.</li>
                      </ul>
                    </li>
                    <li><strong class="uicontrol">heldCapacity</strong> —Number of fulfillment orders that the
                      location is holding capacity for.</li>
                    <li><strong class="uicontrol">locationId</strong> —ID of the location.</li>
                  </ul>
                </li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>