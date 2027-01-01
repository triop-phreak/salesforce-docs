---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 2ba249bfe1f74d4c01f805f4b8ddc6f88368c9c6badb2f08211159b355b94587
title: ConnectApi.ManagedContentNodeType
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_node_type.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_node_type.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2c0eb176a3ba8023d9dbcafc2d4af4f9c98c4ebd6890de6172b597794d1cbd0
description: Managed content node type.
---
# ConnectApi.ManagedContentNodeType

Managed content node type.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1060827e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1060827e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1060827e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1060827e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1060827e27" data-title="Property Name"><samp class="codeph apex_code">label</samp></td>
              <td class="entry" headers="d1060827e29" data-title="Type">String</td>
              <td class="entry" headers="d1060827e31" data-title="Description"><span class="ph" id="label"><a name="label"><!-- --></a>Label of the managed content node type.</span></td>
              <td class="entry" headers="d1060827e33" data-title="Available Version">47.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1060827e27" data-title="Property Name"><samp class="codeph apex_code">name</samp></td>
              <td class="entry" headers="d1060827e29" data-title="Type">String</td>
              <td class="entry" headers="d1060827e31" data-title="Description"><span class="ph" id="name"><a name="name"><!-- --></a>Developer name of the managed content node type.</span></td>
              <td class="entry" headers="d1060827e33" data-title="Available Version">47.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1060827e27" data-title="Property Name"><samp class="codeph apex_code">nodeType</samp></td>
              <td class="entry" headers="d1060827e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ManagedContentNodeTypeEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​NodeTypeEnum</samp></a></td>
              <td class="entry" headers="d1060827e31" data-title="Description">Type of managed content node. Values
                are:<ul class="ul bulletList">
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
              <td class="entry" headers="d1060827e33" data-title="Available Version">47.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.ManagedContentType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_type.htm "Managed content type.")