---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 210f68092485553b68018e1ac93dd5c040539655986db39cf1179575b08a52f4
title: ConnectApi.ProductMediaGroup
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_media_group.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_media_group.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73581b3921f33c4f07bf9eaa4dcb077cc4325800b02e02d5b3554283a9668172
description: Media group associated with a product.
---
# ConnectApi.ProductMediaGroup

Media group associated with a product.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1165215e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1165215e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1165215e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1165215e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1165215e27" data-title="Property Name"><samp class="codeph apex_code">developerName</samp></td>

              <td class="entry" headers="d1165215e29" data-title="Type">String</td>

              <td class="entry" headers="d1165215e31" data-title="Description"><span class="ph" id="developerName"><a name="developerName"><!-- --></a>API name of the product media group.</span></td>

              <td class="entry" headers="d1165215e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1165215e27" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d1165215e29" data-title="Type">String</td>

              <td class="entry" headers="d1165215e31" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>ID of the product media group.</span></td>

              <td class="entry" headers="d1165215e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1165215e27" data-title="Property Name"><samp class="codeph apex_code">mediaItems</samp></td>

              <td class="entry" headers="d1165215e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_media.htm" title="Media associated with a product."><samp class="codeph apex_code">ConnectApi.​ProductMedia</samp></a>&gt;
              </td>

              <td class="entry" headers="d1165215e31" data-title="Description"><span class="ph" id="mediaItems"><a name="mediaItems"><!-- --></a>List of media items within a product media
                  group.</span></td>

              <td class="entry" headers="d1165215e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1165215e27" data-title="Property Name"><samp class="codeph apex_code">name</samp></td>

              <td class="entry" headers="d1165215e29" data-title="Type">String</td>

              <td class="entry" headers="d1165215e31" data-title="Description"><span class="ph" id="name"><a name="name"><!-- --></a>Name of the product media group.</span></td>

              <td class="entry" headers="d1165215e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1165215e27" data-title="Property Name"><samp class="codeph apex_code">usageType</samp></td>

              <td class="entry" headers="d1165215e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#productMediaUsageTypeEnum"><samp class="codeph apex_code">ConnectApi.​ProductMedia​UsageType</samp></a></td>

              <td class="entry" headers="d1165215e31" data-title="Description">Usage type of a product media item within a media group.
                Values are:<ul class="ul bulletList">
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

              <td class="entry" headers="d1165215e33" data-title="Available Version">49.0</td>

            </tr>

          </tbody>
        </table>

#### See Also

- [ConnectApi.ProductDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_detail.htm "Details of a product.")
- [ConnectApi.ProductCategoryDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_category_detail.htm "Details of a product category.")