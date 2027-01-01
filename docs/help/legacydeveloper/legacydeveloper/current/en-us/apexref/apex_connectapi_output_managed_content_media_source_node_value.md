---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 27e613c217a345185c4b04fc2349afe5cebeb0cac8ae8d4b7e0b39c1e213cb67
title: ConnectApi.ManagedContentMediaSourceNodeValue
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_media_source_node_value.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_media_source_node_value.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6864c6b7e1fb039c2e55789d2ba3e5e5c06852bf81d3fef4993f14916d29b679
description: Source of managed content media.
---
# ConnectApi.ManagedContentMediaSourceNodeValue

Source of managed content media.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1059289e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1059289e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1059289e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1059289e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1059289e27" data-title="Property Name"><samp class="codeph apex_code">fileName</samp></td>
              <td class="entry" headers="d1059289e29" data-title="Type">String</td>
              <td class="entry" headers="d1059289e31" data-title="Description"><span class="ph" id="fileName"><a name="fileName"><!-- --></a>File name of the media source.</span></td>
              <td class="entry" headers="d1059289e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1059289e27" data-title="Property Name"><samp class="codeph apex_code">isExternal</samp></td>
              <td class="entry" headers="d1059289e29" data-title="Type">Boolean</td>
              <td class="entry" headers="d1059289e31" data-title="Description"><span class="ph" id="isExternal"><a name="isExternal"><!-- --></a>Specifies whether the media source is referenced via an external URL
                  (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or uploaded (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</span></td>
              <td class="entry" headers="d1059289e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1059289e27" data-title="Property Name"><samp class="codeph apex_code">mediaType</samp></td>
              <td class="entry" headers="d1059289e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ManagedContentMediaTypeEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​MediaType</samp></a></td>
              <td class="entry" headers="d1059289e31" data-title="Description">Type of managed content media.
                Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Document</samp></li>
                  <li class="li"><samp class="codeph apex_code">Image</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d1059289e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1059289e27" data-title="Property Name"><samp class="codeph apex_code">mimeType</samp></td>
              <td class="entry" headers="d1059289e29" data-title="Type">String</td>
              <td class="entry" headers="d1059289e31" data-title="Description"><span class="ph" id="mimeType"><a name="mimeType"><!-- --></a>MIME type of the media source.</span></td>
              <td class="entry" headers="d1059289e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1059289e27" data-title="Property Name"><samp class="codeph apex_code">referenceId</samp></td>
              <td class="entry" headers="d1059289e29" data-title="Type">String</td>
              <td class="entry" headers="d1059289e31" data-title="Description"><span class="ph" id="referenceId"><a name="referenceId"><!-- --></a>Reference ID of the uploaded media source.</span></td>
              <td class="entry" headers="d1059289e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1059289e27" data-title="Property Name"><samp class="codeph apex_code">resourceUrl</samp></td>
              <td class="entry" headers="d1059289e29" data-title="Type">String</td>
              <td class="entry" headers="d1059289e31" data-title="Description"><span class="ph" id="resourceUrl"><a name="resourceUrl"><!-- --></a>Resource URL of the media source.</span></td>
              <td class="entry" headers="d1059289e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1059289e27" data-title="Property Name"><samp class="codeph apex_code">unauthenticatedUrl</samp></td>
              <td class="entry" headers="d1059289e29" data-title="Type">String</td>
              <td class="entry" headers="d1059289e31" data-title="Description"><span class="ph" id="unauthenticatedUrl"><a name="unauthenticatedUrl"><!-- --></a>URL to the media source for unauthenticated users, or <samp class="codeph apex_code"><span class="keyword">null</span></samp> if the media source isn’t available to
                  external users.</span></td>
              <td class="entry" headers="d1059289e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1059289e27" data-title="Property Name"><samp class="codeph apex_code">url</samp></td>
              <td class="entry" headers="d1059289e29" data-title="Type">String</td>
              <td class="entry" headers="d1059289e31" data-title="Description"><span class="ph" id="url"><a name="url"><!-- --></a>URL to the media source for authenticated users.</span></td>
              <td class="entry" headers="d1059289e33" data-title="Available Version">49.0</td>
            </tr>
          </tbody>
        </table>