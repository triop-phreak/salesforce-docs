---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8f8f9fdf140515d7a005f55654c10a441b50ee7ceec59fdf7a28042b38b12ee2
title: ConnectApi.DeliveryRoutingEngineInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_delivery_routing_engine.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_delivery_routing_engine.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e26ecbee61ddc5b7b25ed2472c9abb6038406186add3b7700cb7f6478157c94
description: Input for the Delivery Routing Engine, which retrieves routing rules to determine which fulfillment locations should fulfill products for a given delivery address.
---
# ConnectApi.DeliveryRoutingEngineInputRepresentation

Input for the Delivery Routing Engine, which retrieves routing rules to determine which fulfillment locations should fulfill products for a given delivery address.

<table class="featureTable sort_table" summary="">





          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d625291e51">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d625291e54">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d625291e57">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d625291e60">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d625291e63">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d625291e51" data-title="Property"><samp class="codeph apex_code">deliveryAddress</samp></td>

              <td class="entry" headers="d625291e54" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_delivery_address.htm" title="Delivery address."><samp class="codeph apex_code">ConnectApi.DeliveryAddressInputRepresentation</samp></a></td>

              <td class="entry" headers="d625291e57" data-title="Description">The destination address for delivery. Use a valid address format.<ul class="ul bulletList">
                  <li class="li">Coordinates: latitude and longitude</li>
                  <li class="li">Postal: country code and postal code</li>
                  <li class="li">Geographic: country code, state, and city</li>
                </ul>
              </td>

              <td class="entry" headers="d625291e60" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d625291e63" data-title="Available Version">67.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d625291e51" data-title="Property"><samp class="codeph apex_code">excludeLocations</samp></td>

              <td class="entry" headers="d625291e54" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_location_list.htm" title="A list of location identifiers used to specify locations excluded from routing consideration."><samp class="codeph apex_code">ConnectApi.LocationListInputRepresentation</samp></a></td>

              <td class="entry" headers="d625291e57" data-title="Description">Locations that are excluded from routing consideration. Don't leave any identifier blank. The list can contain up to 100 items.</td>

              <td class="entry" headers="d625291e60" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d625291e63" data-title="Available Version">67.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d625291e51" data-title="Property"><samp class="codeph apex_code">fulfillmentCriteria​GroupName</samp></td>

              <td class="entry" headers="d625291e54" data-title="Type">String</td>

              <td class="entry" headers="d625291e57" data-title="Description">The name of the fulfillment criteria group used for routing.</td>

              <td class="entry" headers="d625291e60" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d625291e63" data-title="Available Version">67.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d625291e51" data-title="Property"><samp class="codeph apex_code">locationGroupName</samp></td>

              <td class="entry" headers="d625291e54" data-title="Type">String</td>

              <td class="entry" headers="d625291e57" data-title="Description">The name of the location group where routing is happening.</td>

              <td class="entry" headers="d625291e60" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d625291e63" data-title="Available Version">67.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d625291e51" data-title="Property"><samp class="codeph apex_code">products</samp></td>

              <td class="entry" headers="d625291e54" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_routing_product.htm" title="A product to route, including its SKU and requested quantity."><samp class="codeph apex_code">ConnectApi.RoutingProductInputRepresentation</samp></a>&gt;
              </td>

              <td class="entry" headers="d625291e57" data-title="Description">The list of products to route. Enter a value between 1 to 2,000 items.</td>

              <td class="entry" headers="d625291e60" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d625291e63" data-title="Available Version">67.0</td>

            </tr>

          </tbody>

        </table>