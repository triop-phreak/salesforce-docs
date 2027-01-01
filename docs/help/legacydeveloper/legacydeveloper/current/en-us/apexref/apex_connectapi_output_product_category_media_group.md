---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 83a3ecbbbc7988989d9c8ed73294a735c03b9afb356b864d492986dfcbe3c2e3
title: ConnectApi.ProductCategoryMediaGroup
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_category_media_group.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_category_media_group.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd9a2fabe07b89977ca1ad189271dea2971e8a7f97acb1313ae869a4543b775b
description: Media group associated with a product category.
---
# ConnectApi.ProductCategoryMediaGroup

Media group associated with a product category.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1156495e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1156495e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1156495e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1156495e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1156495e27" data-title="Property Name"><samp class="codeph apex_code">developerName</samp></td>
              <td class="entry" headers="d1156495e29" data-title="Type">String</td>
              <td class="entry" headers="d1156495e31" data-title="Description">API name of the product category media group.</td>
              <td class="entry" headers="d1156495e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1156495e27" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>
              <td class="entry" headers="d1156495e29" data-title="Type">String</td>
              <td class="entry" headers="d1156495e31" data-title="Description">ID of the product category media group.</td>
              <td class="entry" headers="d1156495e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1156495e27" data-title="Property Name"><samp class="codeph apex_code">mediaItems</samp></td>
              <td class="entry" headers="d1156495e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_category_media.htm" title="Media associated with a product category."><samp class="codeph apex_code">ConnectApi.​ProductCategoryMedia</samp></a>&gt;
              </td>
              <td class="entry" headers="d1156495e31" data-title="Description">List of media items within a product category media group.</td>
              <td class="entry" headers="d1156495e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1156495e27" data-title="Property Name"><samp class="codeph apex_code">name</samp></td>
              <td class="entry" headers="d1156495e29" data-title="Type">String</td>
              <td class="entry" headers="d1156495e31" data-title="Description">Name of the product category media group.</td>
              <td class="entry" headers="d1156495e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1156495e27" data-title="Property Name"><samp class="codeph apex_code">usageType</samp></td>
              <td class="entry" headers="d1156495e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#productMediaUsageTypeEnum"><samp class="codeph apex_code">ConnectApi.​ProductMedia​UsageType</samp></a></td>
              <td class="entry" headers="d1156495e31" data-title="Description">Usage type of a product media item within a media group. Values
                are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Attachment</samp>—Product media group with product documents as attachments.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Banner</samp>—Product category media group with banner images of the product.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Listing</samp>—Product media group with listing images of the product.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Standard</samp>—Product media group with standard images and videos of the product.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Tile</samp>—Product category media group with tile images of the product.
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d1156495e33" data-title="Available Version">49.0</td>
            </tr>
          </tbody>
        </table>