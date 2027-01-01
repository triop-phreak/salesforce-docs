---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 960e40cde19a4d5ba90ea01dd81217c22191a1e818aa407b1f4efc7d0937652f
title: ConnectApi.OCITransferReservationInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_o_c_i_transfer_reservation.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_o_c_i_transfer_reservation.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7397dc5837c7b786c9d20e40420542ed89065d92f4bf54230d11cb2c956ab7e
description: A list of inventory reservation transfers and specifies whether a single failure cancels the entire list.
---
# ConnectApi.OCITransferReservationInputRepresentation

A list of inventory reservation transfers and specifies whether a single failure cancels the entire list.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d688411e35">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d688411e37">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d688411e39">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d688411e41">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d688411e43">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d688411e35 d688411e43" data-title="Property"><samp class="codeph apex_code">allOrNothing​TransferId</samp></td>

              <td class="entry" headers="d688411e37" data-title="Type">String</td>

              <td class="entry" headers="d688411e39" data-title="Description">Controls whether a single failed transfer cancels
                all other transfers in the <samp class="codeph apex_code">transferRecords</samp> list.<ul class="ul bulletList">
                  <li class="li">To allow some transfers in the <samp class="codeph apex_code">transferRecords</samp> list to succeed when others fail, don’t include this
                    property.</li>

                  <li class="li">To cancel all the transfers in the <samp class="codeph apex_code">transferRecords</samp> list when any of them fail, set this property to a
                    UUID. The ID must be unique, but isn’t otherwise used in this version.</li>

                </ul>
              </td>

              <td class="entry" headers="d688411e41" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d688411e35 d688411e43" data-title="Property">51.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d688411e35 d688411e43" data-title="Property"><samp class="codeph apex_code">reservationId</samp></td>

              <td class="entry" headers="d688411e37" data-title="Type">String</td>

              <td class="entry" headers="d688411e39" data-title="Description">The ID of the inventory reservation.</td>

              <td class="entry" headers="d688411e41" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d688411e35 d688411e43" data-title="Property">58.0</td>

            </tr>
            <tr>
              <td class="entry" headers="d688411e35 d688411e43" data-title="Property"><samp class="codeph apex_code">transferRecords</samp></td>
              <td class="entry" headers="d688411e37" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_o_c_i_transfer_reservation_single.htm" title="An inventory reservation transfer.">ConnectApi.​OCITransferReservation​SingleInput​Representation</a></samp>&gt;
              </td>
              <td class="entry" headers="d688411e39" data-title="Description">A list of inventory reservation transfers. The list can include up to
                100 elements.</td>
              <td class="entry" headers="d688411e41" data-title="Required or Optional">At least one element is required.</td>
              <td class="entry" headers="d688411e35 d688411e43" data-title="Property">51.0</td>
            </tr>
          </tbody>
        </table>