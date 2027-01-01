---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f1c91189f630532f2ceb05b14983d534963f0d757e59996e167d850cb651e13c
title: ConnectApi.ProductMedia
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_media.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_media.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14803fede5942771602a59f7164f9f49ddfbfdb7efecda84fad00ed969bf4b5e
description: Media associated with a product.
---
# ConnectApi.ProductMedia

Media associated with a product.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1164248e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1164248e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1164248e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1164248e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1164248e27" data-title="Property Name"><samp class="codeph apex_code">alternateText</samp></td>

              <td class="entry" headers="d1164248e29" data-title="Type">String</td>

              <td class="entry" headers="d1164248e31" data-title="Description"><span class="ph" id="alternateText"><a name="alternateText"><!-- --></a>Alternative text for the product media.</span></td>

              <td class="entry" headers="d1164248e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1164248e27" data-title="Property Name"><samp class="codeph apex_code">contentVersionId</samp></td>

              <td class="entry" headers="d1164248e29" data-title="Type">String</td>

              <td class="entry" headers="d1164248e31" data-title="Description"><span class="ph" id="contentVersionId"><a name="contentVersionId"><!-- --></a>ID of the latest published content version if the
                  media is stored as a ContentDocument. If the image is a customer-provided external
                  URL, the value is <samp class="codeph apex_code"><span class="keyword">null</span></samp>. Not supported in
                  enhanced CMS workspaces.</span></td>

              <td class="entry" headers="d1164248e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1164248e27" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d1164248e29" data-title="Type">String</td>

              <td class="entry" headers="d1164248e31" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>ID of the product image.</span></td>

              <td class="entry" headers="d1164248e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1164248e27" data-title="Property Name"><samp class="codeph apex_code">mediaType</samp></td>

              <td class="entry" headers="d1164248e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#productMediaTypeEnum"><samp class="codeph apex_code">ConnectApi.​ProductMediaType</samp></a></td>

              <td class="entry" headers="d1164248e31" data-title="Description">Type of product media. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Document</samp></li>
                  <li class="li"><samp class="codeph apex_code">Image</samp></li>
                  <li class="li"><samp class="codeph apex_code">Video</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d1164248e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1164248e27" data-title="Property Name"><samp class="codeph apex_code">sortOrder</samp></td>

              <td class="entry" headers="d1164248e29" data-title="Type">Integer</td>

              <td class="entry" headers="d1164248e31" data-title="Description"><span class="ph" id="sortOrder"><a name="sortOrder"><!-- --></a>Sort order of a media item within a media
                  group.</span></td>

              <td class="entry" headers="d1164248e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1164248e27" data-title="Property Name"><samp class="codeph apex_code">thumbnailUrl</samp></td>

              <td class="entry" headers="d1164248e29" data-title="Type">String</td>

              <td class="entry" headers="d1164248e31" data-title="Description"><span class="ph" id="thumbnailUrl"><a name="thumbnailUrl"><!-- --></a>URL of the thumbnail for product media. If a value
                  exists, it should be used for the thumbnail whether the image is natively uploaded
                  or hosted externally. Not supported in enhanced CMS workspaces.</span></td>

              <td class="entry" headers="d1164248e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1164248e27" data-title="Property Name"><samp class="codeph apex_code">title</samp></td>

              <td class="entry" headers="d1164248e29" data-title="Type">String</td>

              <td class="entry" headers="d1164248e31" data-title="Description"><span class="ph" id="title"><a name="title"><!-- --></a>Title of the product media.</span></td>

              <td class="entry" headers="d1164248e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1164248e27" data-title="Property Name"><samp class="codeph apex_code">url</samp></td>

              <td class="entry" headers="d1164248e29" data-title="Type">String</td>

              <td class="entry" headers="d1164248e31" data-title="Description"><span class="ph" id="url"><a name="url"><!-- --></a>URL of the product media.</span></td>

              <td class="entry" headers="d1164248e33" data-title="Available Version">49.0</td>

            </tr>

          </tbody>
        </table>

#### See Also

- [ConnectApi.CartItemProduct](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_product_summary.htm "Product summary for a cart item.")
- [ConnectApi.ProductDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_detail.htm "Details of a product.")
- [ConnectApi.ProductMediaGroup](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_media_group.htm "Media group associated with a product.")
- [ConnectApi.OrderItemSummaryProduct](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary_product.htm "Product item mapped to the order item summary.")
- [ConnectApi.ProductSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_summary.htm "Product summary.")