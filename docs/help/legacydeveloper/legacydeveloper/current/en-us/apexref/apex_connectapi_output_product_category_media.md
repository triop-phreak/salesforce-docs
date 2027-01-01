---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e9e21b9338facc7a734bf08e52eb46950274a2725c9f1d07f8b7ca069a3e7b7d
title: ConnectApi.ProductCategoryMedia
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_category_media.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_category_media.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf6753959caaa895c15674fbec8dabbd935bff889ac5f9c822460853e6927a0f
description: Media associated with a product category.
---
# ConnectApi.ProductCategoryMedia

Media associated with a product category.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1155610e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1155610e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1155610e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1155610e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1155610e27" data-title="Property Name"><samp class="codeph apex_code">alternateText</samp></td>

              <td class="entry" headers="d1155610e29" data-title="Type">String</td>

              <td class="entry" headers="d1155610e31" data-title="Description">Alternative text for the product category media.</td>

              <td class="entry" headers="d1155610e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1155610e27" data-title="Property Name"><samp class="codeph apex_code">contentVersionId</samp></td>

              <td class="entry" headers="d1155610e29" data-title="Type">String</td>

              <td class="entry" headers="d1155610e31" data-title="Description">ID of the latest published content version if the media is stored as a ContentDocument. If the image is a customer-provided external URL, the value is <samp class="codeph apex_code"><span class="keyword">null</span></samp>. Not supported in enhanced CMS workspaces.</td>

              <td class="entry" headers="d1155610e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1155610e27" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d1155610e29" data-title="Type">String</td>

              <td class="entry" headers="d1155610e31" data-title="Description">ID of the product category image.</td>

              <td class="entry" headers="d1155610e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1155610e27" data-title="Property Name"><samp class="codeph apex_code">mediaType</samp></td>

              <td class="entry" headers="d1155610e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#productMediaTypeEnum"><samp class="codeph apex_code">ConnectApi.​ProductMediaType</samp></a></td>

              <td class="entry" headers="d1155610e31" data-title="Description">Type of product media. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Document</samp></li>
                  <li class="li"><samp class="codeph apex_code">Image</samp></li>
                  <li class="li"><samp class="codeph apex_code">Video</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d1155610e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1155610e27" data-title="Property Name"><samp class="codeph apex_code">sortOrder</samp></td>

              <td class="entry" headers="d1155610e29" data-title="Type">Integer</td>

              <td class="entry" headers="d1155610e31" data-title="Description">Sort order of a media item inside a media group.</td>

              <td class="entry" headers="d1155610e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1155610e27" data-title="Property Name"><samp class="codeph apex_code">thumbnailUrl</samp></td>

              <td class="entry" headers="d1155610e29" data-title="Type">String</td>

              <td class="entry" headers="d1155610e31" data-title="Description">URL of the thumbnail for product media. If a value exists, it should be used for the thumbnail whether the image is natively uploaded or hosted externally. Not supported in enhanced CMS workspaces.</td>

              <td class="entry" headers="d1155610e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1155610e27" data-title="Property Name"><samp class="codeph apex_code">title</samp></td>

              <td class="entry" headers="d1155610e29" data-title="Type">String</td>

              <td class="entry" headers="d1155610e31" data-title="Description">Title of the product category media.</td>

              <td class="entry" headers="d1155610e33" data-title="Available Version">49.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1155610e27" data-title="Property Name"><samp class="codeph apex_code">url</samp></td>

              <td class="entry" headers="d1155610e29" data-title="Type">String</td>

              <td class="entry" headers="d1155610e31" data-title="Description">URL of the product category media.</td>

              <td class="entry" headers="d1155610e33" data-title="Available Version">49.0</td>

            </tr>

          </tbody>
        </table>

#### See Also

- [ConnectApi.ProductCategoryMediaGroup](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_category_media_group.htm "Media group associated with a product category.")
- [ConnectApi.ProductCategoryDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_category_detail.htm "Details of a product category.")