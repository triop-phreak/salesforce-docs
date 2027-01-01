---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ae56b992b347ab745332e81eebf3cc64d289192aaa6593c8ca7a924eebee9ca1
title: ConnectApi.ManagedContentSpaceChannelRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_space_channel.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_space_channel.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a6fb3ee0019d28cff4c00410a43621b87fa6728082a852973c809bae22af237
description: Managed content space channel.
---
# ConnectApi.ManagedContentSpaceChannelRepresentation

Managed content space channel.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1066135e26">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1066135e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1066135e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1066135e32">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1066135e26" data-title="Property Name"><samp class="codeph apex_code">channelSummary</samp></td>
              <td class="entry" headers="d1066135e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_channel_summary.htm" title="Managed content channel."><samp class="codeph apex_code">ConnectApi.​ManagedContent​ChannelSummary</samp></a></td>
              <td class="entry" headers="d1066135e30" data-title="Description"><span class="ph" id="channelSummary"><a name="channelSummary"><!-- --></a>Information about the managed content space channel.</span></td>
              <td class="entry" headers="d1066135e32" data-title="Available Version">62.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1066135e26" data-title="Property Name"><samp class="codeph apex_code">createdBy</samp></td>
              <td class="entry" headers="d1066135e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_user_summary.htm" title="Information about the user who created or modified the content."><samp class="codeph apex_code">ConnectApi.​ManagedContent​UserSummary</samp></a></td>
              <td class="entry" headers="d1066135e30" data-title="Description"><span class="ph" id="createdBy"><a name="createdBy"><!-- --></a>Information about the user who created the managed content space
                  channel.</span></td>
              <td class="entry" headers="d1066135e32" data-title="Available Version">62.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1066135e26" data-title="Property Name"><samp class="codeph apex_code">createdDate</samp></td>
              <td class="entry" headers="d1066135e28" data-title="Type">Datetime</td>
              <td class="entry" headers="d1066135e30" data-title="Description"><span class="ph" id="createdDate"><a name="createdDate"><!-- --></a>Date when the managed content space channel was created.</span></td>
              <td class="entry" headers="d1066135e32" data-title="Available Version">62.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1066135e26" data-title="Property Name"><samp class="codeph apex_code">status</samp></td>
              <td class="entry" headers="d1066135e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ManagedContentSpaceChannelStatusEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​SpaceChannel​Status</samp></a></td>
              <td class="entry" headers="d1066135e30" data-title="Description">Status of the add or remove operation for a channel and managed content space.<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Added</samp>—Channel was added to the managed content space.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Failed</samp>—Add or remove operation failed.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Pending</samp>—Add or remove operation is pending.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Removed</samp>—Channel was removed from the managed content space.
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d1066135e32" data-title="Available Version">62.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.ManagedContentSpaceChannelsRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_space_channels.htm "List of managed content space channels.")