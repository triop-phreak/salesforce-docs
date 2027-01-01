---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: eff5fe96ebc2254773f88d52332539ef707ae18123d5ac9d77f7e92d403b200e
title: ConnectApi.OrderShipmentItemCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_shipment_item_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_shipment_item_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91cf7a311c20d3debffab4c96982445c27d41ad68a25ae98585ff144381a9cc1
description: Collection of order shipment items.
---
# ConnectApi.OrderShipmentItemCollection

Collection of order shipment items.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1120822e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1120822e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1120822e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1120822e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1120822e27" data-title="Property Name"><samp class="codeph apex_code">count</samp></td>
              <td class="entry" headers="d1120822e29" data-title="Type">Integer</td>
              <td class="entry" headers="d1120822e31" data-title="Description">Total number of records returned in a page.</td>
              <td class="entry" headers="d1120822e33" data-title="Available Version">52.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1120822e27" data-title="Property Name"><samp class="codeph apex_code">currentPageToken</samp></td>
              <td class="entry" headers="d1120822e29" data-title="Type">String</td>
              <td class="entry" headers="d1120822e31" data-title="Description">Token identifying the current page of order shipment items.</td>
              <td class="entry" headers="d1120822e33" data-title="Available Version">52.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1120822e27" data-title="Property Name"><samp class="codeph apex_code">currentPageUrl</samp></td>
              <td class="entry" headers="d1120822e29" data-title="Type">String</td>
              <td class="entry" headers="d1120822e31" data-title="Description">URL to the current page of order shipment items.</td>
              <td class="entry" headers="d1120822e33" data-title="Available Version">52.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1120822e27" data-title="Property Name"><samp class="codeph apex_code">items</samp></td>
              <td class="entry" headers="d1120822e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_shipment_item.htm" title="Shipment item."><samp class="codeph apex_code">ConnectApi.​OrderShipmentItem</samp></a>&gt;
              </td>
              <td class="entry" headers="d1120822e31" data-title="Description">Collection of order shipment items.</td>
              <td class="entry" headers="d1120822e33" data-title="Available Version">52.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1120822e27" data-title="Property Name"><samp class="codeph apex_code">nextPageToken</samp></td>
              <td class="entry" headers="d1120822e29" data-title="Type">String</td>
              <td class="entry" headers="d1120822e31" data-title="Description">Token identifying the next page of order shipment items.</td>
              <td class="entry" headers="d1120822e33" data-title="Available Version">52.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1120822e27" data-title="Property Name"><samp class="codeph apex_code">nextPageUrl</samp></td>
              <td class="entry" headers="d1120822e29" data-title="Type">String</td>
              <td class="entry" headers="d1120822e31" data-title="Description">URL to the next page of order shipment items.</td>
              <td class="entry" headers="d1120822e33" data-title="Available Version">52.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1120822e27" data-title="Property Name"><samp class="codeph apex_code">previousPageToken</samp></td>
              <td class="entry" headers="d1120822e29" data-title="Type">String</td>
              <td class="entry" headers="d1120822e31" data-title="Description">Token identifying the previous page of order shipment items.</td>
              <td class="entry" headers="d1120822e33" data-title="Available Version">52.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1120822e27" data-title="Property Name"><samp class="codeph apex_code">previousPageUrl</samp></td>
              <td class="entry" headers="d1120822e29" data-title="Type">String</td>
              <td class="entry" headers="d1120822e31" data-title="Description">URL to the previous page of order shipment items.</td>
              <td class="entry" headers="d1120822e33" data-title="Available Version">52.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1120822e27" data-title="Property Name"><samp class="codeph apex_code">sortOrder</samp></td>
              <td class="entry" headers="d1120822e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#OrderShipmentItemSortEnum"><samp class="codeph apex_code">ConnectApi.​OrderShipment​ItemSort</samp></a></td>
              <td class="entry" headers="d1120822e31" data-title="Description">Sort order for order shipment items. Values
                are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">IdAsc</samp>—Sorts by ID in ascending alphanumeric order (A–Z, 0–9).
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">IdDesc</samp>—Sorts by ID in descending alphanumeric order (Z–A, 9–0).
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d1120822e33" data-title="Available Version">52.0</td>
            </tr>
          </tbody>
        </table>