---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 85307f7f54fe40b1001ce1420c525a431c24c9d56e384bc64e1e2e530c07a190
title: ConnectApi.DatacloudOrderInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_datacloud_order.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_datacloud_order.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f8674864d596993fa73450c96677b06e6bccea281fb049dddadb843555259d2
description: Input representation for a Datacloud order to purchase contacts or companies and retrieve purchase information.
---
# ConnectApi.DatacloudOrderInput

Input representation for a Datacloud order to purchase contacts or companies and retrieve purchase information.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d623418e36">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d623418e39">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d623418e42">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d623418e45">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d623418e48">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d623418e36 d623418e48" data-title="Property"><samp class="codeph apex_code">companyIds</samp></td>

              <td class="entry" headers="d623418e39" data-title="Type">String</td>

              <td class="entry" headers="d623418e42" data-title="Description">A comma-separated list of identification numbers for the companies to be
                purchased.<p class="p">You can’t include any contact IDs or your purchase fails.</p>
              </td>

              <td class="entry" headers="d623418e45" data-title="Required or Optional">Required to purchase companies</td>

              <td class="entry" headers="d623418e36 d623418e48" data-title="Property">32.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d623418e36 d623418e48" data-title="Property"><samp class="codeph apex_code">contactIds</samp></td>

              <td class="entry" headers="d623418e39" data-title="Type">String</td>

              <td class="entry" headers="d623418e42" data-title="Description">A comma-separated list of identification numbers for the contacts to be
                purchased.<p class="p">You can’t include any company IDs or your purchase fails.</p>
              </td>

              <td class="entry" headers="d623418e45" data-title="Required or Optional">Required to purchase contacts</td>

              <td class="entry" headers="d623418e36 d623418e48" data-title="Property">32.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d623418e36 d623418e48" data-title="Property"><samp class="codeph apex_code">userType</samp></td>

              <td class="entry" headers="d623418e39" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#DatacloudUserType">ConnectApi.ConnectDatacloudUserType</a></td>

              <td class="entry" headers="d623418e42" data-title="Description">Indicates the Data.com user type to be
                used. There are two user types. <ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">Monthly</samp> (default)
                  </li>

                  <li class="li"><samp class="codeph nolang">Listpool</samp></li>

                </ul>
              </td>

              <td class="entry" headers="d623418e45" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d623418e36 d623418e48" data-title="Property">32.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [postOrder(orderInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_Datacloud_static_methods.htm#apex_ConnectAPI_Datacloud_postOrder_1 "Purchase records that are listed in an input file.")