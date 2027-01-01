---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b047f2d09c4d4ac8c44e83b954bfcfe14c9957766a5f1ff9ece65a55e2cd7c72
title: ConnectApi.ManagedContentMediaNodeValue
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_media_node_value.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_media_node_value.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81971349c60c3f8b4ff92a9bc66e9d375ad9dc7b99c73e27bcba85b5509e9234
description: Managed content node of media type.
---
# ConnectApi.ManagedContentMediaNodeValue

Managed content node of media type.

Subclass of [ConnectApi.ManagedContentNodeValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_node_value.htm "Managed content node.").

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1058133e47">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1058133e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1058133e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1058133e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1058133e47" data-title="Property Name"><samp class="codeph apex_code">altText</samp></td>

              <td class="entry" headers="d1058133e50" data-title="Type">String</td>

              <td class="entry" headers="d1058133e53" data-title="Description"><span class="ph" id="altText"><a name="altText"><!-- --></a>Alternative text for the managed content node.</span></td>

              <td class="entry" headers="d1058133e56" data-title="Available Version">47.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1058133e47" data-title="Property Name"><samp class="codeph apex_code">altUrl</samp></td>

              <td class="entry" headers="d1058133e50" data-title="Type">String</td>

              <td class="entry" headers="d1058133e53" data-title="Description">
                <span class="ph" id="altUrl"><a name="altUrl"><!-- --></a>Alternative URL to the managed content node.</span>
                <p class="p" id="altUrlVersionInfo"><a name="altUrlVersionInfo"><!-- --></a>In version 49.0 and later, this information is returned in
                  the <samp class="codeph apex_code">thumbnailUrl</samp> property.</p>
              </td>

              <td class="entry" headers="d1058133e56" data-title="Available Version">47.0–48.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1058133e47" data-title="Property Name"><samp class="codeph apex_code">contentKey</samp></td>

              <td class="entry" headers="d1058133e50" data-title="Type">String</td>

              <td class="entry" headers="d1058133e53" data-title="Description">Content key of the managed content.</td>

              <td class="entry" headers="d1058133e56" data-title="Available Version">51.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1058133e47" data-title="Property Name"><samp class="codeph apex_code">fileName</samp></td>

              <td class="entry" headers="d1058133e50" data-title="Type">String</td>

              <td class="entry" headers="d1058133e53" data-title="Description"><span class="ph" id="fileName"><a name="fileName"><!-- --></a>File name of the managed content node.</span></td>

              <td class="entry" headers="d1058133e56" data-title="Available Version">48.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1058133e47" data-title="Property Name"><samp class="codeph apex_code">mediaType</samp></td>

              <td class="entry" headers="d1058133e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ManagedContentMediaTypeEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​MediaType</samp></a></td>

              <td class="entry" headers="d1058133e53" data-title="Description">Type of managed content media.<span class="ph" id="managedContentMediaNodeValueMediaType"><a name="managedContentMediaNodeValueMediaType"><!-- --></a> Value is <samp class="codeph apex_code">Image</samp>.</span>
              </td>

              <td class="entry" headers="d1058133e56" data-title="Available Version">47.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1058133e47" data-title="Property Name"><samp class="codeph apex_code">mimeType</samp></td>

              <td class="entry" headers="d1058133e50" data-title="Type">String</td>

              <td class="entry" headers="d1058133e53" data-title="Description"><span class="ph" id="mimeType"><a name="mimeType"><!-- --></a>MIME type of the managed content node.</span></td>

              <td class="entry" headers="d1058133e56" data-title="Available Version">47.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1058133e47" data-title="Property Name"><samp class="codeph apex_code">resourceUrl</samp></td>

              <td class="entry" headers="d1058133e50" data-title="Type">String</td>

              <td class="entry" headers="d1058133e53" data-title="Description">
                <span class="ph" id="resourceUrl"><a name="resourceUrl"><!-- --></a>Resource URL to the image.</span>
                <p class="p" id="resourceUrlVersioning"><a name="resourceUrlVersioning"><!-- --></a>In version 48.0, the resource URL is available if
                  referencing asset files and is <samp class="codeph apex_code"><span class="keyword">null</span></samp> if
                  referencing media. In version 49.0 and later, the resource URL is available if
                  referencing asset files or media.</p>
              </td>

              <td class="entry" headers="d1058133e56" data-title="Available Version">48.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1058133e47" data-title="Property Name"><samp class="codeph apex_code">thumbnailUrl</samp></td>

              <td class="entry" headers="d1058133e50" data-title="Type">String</td>

              <td class="entry" headers="d1058133e53" data-title="Description"><span class="ph" id="thumbnailUrl"><a name="thumbnailUrl"><!-- --></a>URL to the thumbnail of the media.</span></td>

              <td class="entry" headers="d1058133e56" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1058133e47" data-title="Property Name"><samp class="codeph apex_code">title</samp></td>

              <td class="entry" headers="d1058133e50" data-title="Type">String</td>

              <td class="entry" headers="d1058133e53" data-title="Description"><span class="ph" id="title"><a name="title"><!-- --></a>Title of the managed content node.</span></td>

              <td class="entry" headers="d1058133e56" data-title="Available Version">47.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1058133e47" data-title="Property Name"><samp class="codeph apex_code">unauthenticatedUrl</samp></td>

              <td class="entry" headers="d1058133e50" data-title="Type">String</td>

              <td class="entry" headers="d1058133e53" data-title="Description"><span class="ph" id="unauthenticatedUrl"><a name="unauthenticatedUrl"><!-- --></a>Unauthenticated URL to the image or <samp class="codeph apex_code"><span class="keyword">null</span></samp> if the image isn’t visible to external
                  users.</span></td>

              <td class="entry" headers="d1058133e56" data-title="Available Version">48.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1058133e47" data-title="Property Name"><samp class="codeph apex_code">url</samp></td>

              <td class="entry" headers="d1058133e50" data-title="Type">String</td>

              <td class="entry" headers="d1058133e53" data-title="Description"><span class="ph" id="url"><a name="url"><!-- --></a>URL to the image.</span></td>

              <td class="entry" headers="d1058133e56" data-title="Available Version">47.0</td>

            </tr>

          </tbody>

        </table>