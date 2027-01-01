---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d83dcf29fddad13ad05d8199c47039c067af8be8f23fd38960daeaf01c756aa6
title: Order Routing Rank by Average Distance Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_om_actions_order_routing_rank_average_distance.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_order_routing_rank_average_distance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f7367e6a7d9bc2e3f6f070ef68dbd53220b52c30d4ebfed5df5f2cdb337c40c
description: In Salesforce Order Management, calculate the average distance from sets of inventory locations to an order recipient, and return the sets sorted by that average distance. Use this action to compare the average shipping distances for different sets of locations that can fulfill an order.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Order Routing Rank by Average Distance Action

In Salesforce Order Management, calculate the average distance from sets of inventory locations to an order recipient, and return the sets sorted by that average distance. Use this action to compare the average shipping distances for different sets of locations that can fulfill an order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Salesforce Order Management add-on. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **Order Management** category, and search for **Order Routing Rank By Average Distance**.

Set Input Values

Use values from earlier in the flow to set the inputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.006802721088434%">
          <col style="width:82.99319727891157%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225757e89">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225757e92">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d225757e89 ">
              <strong class="uicontrol">Order Routing Rank By Average Distance Input</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225757e92 ">
              <p>This input is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_rank_average_distance.htm" target="_blank">ConnectApi.RankAverageDistanceInputRepresentation</a>.</p>
              <p>The
                <strong class="uicontrol">deliveryCountryCode</strong> field is the country code of the order
                recipient.
              </p>
              <p>The <strong class="uicontrol">deliveryPostalCode</strong> field is the postal
                code of the order recipient.</p>
              <p>The <strong class="uicontrol">distanceUnit</strong> field
                specifies whether to return average distances in miles or kilometers,
                respectively. The value can be <kbd>mi</kbd> or
                <kbd>km</kbd>.
              </p>
              <p>The <strong class="uicontrol">sortResult</strong> field
                specifies whether to sort the location sets in ascending or descending order by
                average distance. The value can be <kbd>ASC</kbd> or
                <kbd>DESC</kbd>.
              </p>
              <p>The <strong class="uicontrol">targetLocations</strong>
                field is a list of Apex-defined variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_target_location.htm" target="_blank">ConnectApi.TargetLocationInputRepresentation</a>. Each of
                the variables represents a set of fulfillment locations that can fulfill an order
                together, and includes one field: <strong class="uicontrol">locations</strong>. This field is a
                list of Apex-defined variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_location.htm" target="_blank">ConnectApi.LocationInputRepresentation</a>, each of which
                represents one location in the list and contains these fields:</p>
              <ul>
                <li><strong class="uicontrol">countryCode</strong> — Country code of the location.</li>
                <li><strong class="uicontrol">locationIdentifier</strong> — ID of the location.</li>
                <li><strong class="uicontrol">postalCode</strong> — Postal code of the location.</li>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225757e195">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225757e198">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d225757e195 ">
              <strong class="uicontrol">Order Routing Rank By Average Distance Output</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225757e198 ">
              <p>This output is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_rank_average_distance_output.htm" target="_blank">ConnectApi.RankAverageDistanceOutputRepresentation</a>, which contains the
                list of fulfillment location sets, sorted by average distance to the order
                recipient.</p>
              <p>The <strong class="uicontrol">distanceUnit</strong> field is the specified unit of
                distance. It can be <kbd>miles</kbd> or
                <kbd>kilometers</kbd>.
              </p>
              <p>The <strong class="uicontrol">results</strong> field
                is a list of Apex-defined variables of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_change_item_output.htm" target="_blank">ConnectApi.AverageDistanceResultOutputRepresentation</a>,
                each of which includes one field: <strong class="uicontrol">distanceCalculation</strong>. It’s
                an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_distance_calculation_output.htm" target="_blank">ConnectApi.DistanceCalculationOutputRepresentation</a>, which includes these
                fields:</p>
              <ul>
                <li><strong class="uicontrol">averageDistance</strong> — Average distance from the locations to
                  the order recipient.</li>
                <li><strong class="uicontrol">locations</strong> — A list of Apex-defined variables of class
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_location_output.htm" target="_blank">ConnectApi.LocationOutputRepresentation</a>, each of which
                  represents a location in the set and includes two fields:<ul>
                    <li><strong class="uicontrol">distance</strong> — Distance from the location to the order
                      recipient.</li>
                    <li><strong class="uicontrol">locationIdentifier</strong> — ID of the location.</li>
                  </ul>
                </li>
                <li><strong class="uicontrol">rank</strong> — This result’s rank among all results by average
                  distance to the order recipient.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Usage

To set up the Order Routing Rank By Average Distance Input:

- Use Assignment elements to set the **countryCode**, **locationIdentifier**, and **postalCode** field values on one or more **ConnectApi.LocationInputRepresentation** variables to represent the locations in a set.
- Use an Assignment element to add the **ConnectApi.LocationInputRepresentation** variables to the **locations** field on a **ConnectApi.TargetLocationInputRepresentation** variable.
- Repeat the previous two steps for each set of fulfillment locations.
- Use an Assignment element to add the **ConnectApi.TargetLocationInputRepresentation** variables to the **targetLocations** field on a **ConnectApi.RankAverageDistanceInputRepresentation** variable.
- Use Assignment elements to set the **deliveryCountryCode**, **deliveryPostalCode**, **distanceUnit**, and **sortResult** field values on the **ConnectApi.RankAverageDistanceInputRepresentation** variable.
- Use the **ConnectApi.RankAverageDistanceInputRepresentation** variable in the action input.

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")