---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1fb9a4b4485e67864594fac2e7b39a27157c4233e7fcf4ef275a997e15004c1e
title: ConnectApi.FilePreview
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_file_preview.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_file_preview.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 615b3fe6fc6590c0e86e024b07379faff8111d5b0a6737d33c415f318f48033c
description: A file preview.
---
# ConnectApi.FilePreview

A file preview.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1005414e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1005414e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1005414e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1005414e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1005414e27" data-title="Property Name"><samp class="codeph apex_code">format</samp></td>
              <td class="entry" headers="d1005414e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#FilePreviewFormat_enum"><samp class="codeph apex_code">ConnectApi.​FilePreviewFormat</samp></a></td>
              <td class="entry" headers="d1005414e31" data-title="Description">The format of the preview. Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">Audio</samp>—Preview format is MP3.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Jpg</samp>—Preview format is JPG.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Pdf</samp>—Preview format is PDF.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Svg</samp>—Preview format is compressed SVG.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Thumbnail</samp>—Preview format is 240 x 180 PNG.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">ThumbnailBig</samp>—Preview format is 720 x 480 PNG.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">ThumbnailTiny</samp>—Preview format is 120 x 90 PNG.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Video</samp>—Preview format is MP4.
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d1005414e33" data-title="Available Version">39.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1005414e27" data-title="Property Name"><samp class="codeph apex_code">previewUrlCount</samp></td>
              <td class="entry" headers="d1005414e29" data-title="Type">Integer</td>
              <td class="entry" headers="d1005414e31" data-title="Description">The total number of preview URLs for this preview format.</td>
              <td class="entry" headers="d1005414e33" data-title="Available Version">39.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1005414e27" data-title="Property Name"><samp class="codeph apex_code">previewUrls</samp></td>
              <td class="entry" headers="d1005414e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_file_preview_url.htm#apex_connectapi_output_file_preview_url" title="A URL to a file preview."><samp class="codeph apex_code">ConnectApi.​FilePreviewUrl</samp></a>&gt;
              </td>
              <td class="entry" headers="d1005414e31" data-title="Description">A list of file preview URLs.</td>
              <td class="entry" headers="d1005414e33" data-title="Available Version">39.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1005414e27" data-title="Property Name"><samp class="codeph apex_code">status</samp></td>
              <td class="entry" headers="d1005414e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#FilePreviewStatus_enum"><samp class="codeph apex_code">ConnectApi.​FilePreviewStatus</samp></a></td>
              <td class="entry" headers="d1005414e31" data-title="Description">The availability status of the preview. Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Available</samp>—Preview is available.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">InProgress</samp>—Preview is being processed.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">NotAvailable</samp>—Preview is unavailable.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">NotScheduled</samp>—Generation of the preview isn’t scheduled yet.
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d1005414e33" data-title="Available Version">39.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1005414e27" data-title="Property Name"><samp class="codeph apex_code">url</samp></td>
              <td class="entry" headers="d1005414e29" data-title="Type">String</td>
              <td class="entry" headers="d1005414e31" data-title="Description">The URL for the file preview.</td>
              <td class="entry" headers="d1005414e33" data-title="Available Version">39.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.FilePreviewCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_file_preview_collection.htm "A collection of file previews.")