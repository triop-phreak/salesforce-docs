---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: fe460b38f77fe3d00cb6664524bdfe9a47b9209a71b7f92ddd4e5b66ebb596e5
title: ConnectApi.ManagedContentNodeValue
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_node_value.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_node_value.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 218d297062176f464a672537bb1469c033db05926a663b6127cb3da2467e8bc8
description: Managed content node.
---
# ConnectApi.ManagedContentNodeValue

Managed content node.

This class is abstract.

Superclass of:

- [ConnectApi.ManagedContentDateAndTimeNodeValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_date_and_time_node_value.htm "Managed content node of date and time type.")
- [ConnectApi.ManagedContentDateNodeValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_date_node_value.htm "Managed content node of date type.")
- [ConnectApi.ManagedContentMediaNodeValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_media_node_value.htm "Managed content node of media type.")
- [ConnectApi.ManagedContentMediaSourceNodeValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_media_source_node_value.htm "Source of managed content media.")
- [ConnectApi.ManagedContentTextNodeValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_text_node_value.htm "Managed content node of text type.")

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1061326e90">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1061326e93">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1061326e96">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1061326e99">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1061326e90" data-title="Property Name"><samp class="codeph apex_code">nodeType</samp></td>

              <td class="entry" headers="d1061326e93" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ManagedContentNodeTypeEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​NodeType</samp></a></td>

              <td class="entry" headers="d1061326e96" data-title="Description">Type of managed content node.
                Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code"><span class="keyword">Date</span></samp></li>
                  <li class="li"><samp class="codeph apex_code">DateTime</samp></li>
                  <li class="li"><samp class="codeph apex_code">Media</samp></li>
                  <li class="li"><samp class="codeph apex_code">MediaSource</samp></li>
                  <li class="li"><samp class="codeph apex_code">MultilineText</samp></li>
                  <li class="li"><samp class="codeph apex_code">NameField</samp></li>
                  <li class="li"><samp class="codeph apex_code">RichText</samp></li>
                  <li class="li"><samp class="codeph apex_code">Text</samp></li>
                  <li class="li"><samp class="codeph apex_code">Url</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d1061326e99" data-title="Available Version">47.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.ManagedContentVersion](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_version.htm "Managed content version.")