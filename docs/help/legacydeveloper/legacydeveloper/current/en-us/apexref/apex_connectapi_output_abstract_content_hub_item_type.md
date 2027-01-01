---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 144828f46de60d3695980d9b1310e7cae7c6e586620ca3bbc9a945d88c5e75c1
title: ConnectApi.AbstractContentHubItemType
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_abstract_content_hub_item_type.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_content_hub_item_type.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 466c0e4c65999da4e1aa8c134ea3ec090c402989eea6f1d5ef24844c2bca74d5
description: An item type associated with a repository folder.
---
# ConnectApi.AbstractContentHubItemType

An item type associated with a repository folder.

This class is abstract.

Superclass of:

- [ConnectApi.ContentHubItemTypeDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_content_hub_item_type_detail.htm "The details of an item type associated with a repository folder.")
- [ConnectApi.ContentHubItemTypeSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_content_hub_item_type_summary.htm "The summary of an item type associated with a repository folder.")

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d771236e63">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d771236e66">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d771236e69">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d771236e72">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d771236e63" data-title="Property Name"><samp class="codeph apex_code">contentStream​Support</samp></td>

              <td class="entry" headers="d771236e66" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ContentHubStreamSupportEnum"><samp class="codeph apex_code">ConnectApi.​ContentHub​StreamSupport</samp></a></td>

              <td class="entry" headers="d771236e69" data-title="Description">Support for content streaming.
                Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">ContentStreamAllowed</samp></li>
                  <li class="li"><samp class="codeph nolang">ContentStreamNotAllowed</samp></li>
                  <li class="li"><samp class="codeph nolang">ContentStreamRequired</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d771236e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d771236e63" data-title="Property Name"><samp class="codeph apex_code">description</samp></td>

              <td class="entry" headers="d771236e66" data-title="Type">String</td>

              <td class="entry" headers="d771236e69" data-title="Description"><span class="ph" id="description"><a name="description"><!-- --></a>Description of the item type.</span></td>

              <td class="entry" headers="d771236e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d771236e63" data-title="Property Name"><samp class="codeph apex_code">displayName</samp></td>

              <td class="entry" headers="d771236e66" data-title="Type">String</td>

              <td class="entry" headers="d771236e69" data-title="Description"><span class="ph" id="displayName"><a name="displayName"><!-- --></a>Display name of the item type.</span></td>

              <td class="entry" headers="d771236e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d771236e63" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d771236e66" data-title="Type">String</td>

              <td class="entry" headers="d771236e69" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>ID of the item type.</span></td>

              <td class="entry" headers="d771236e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d771236e63" data-title="Property Name"><samp class="codeph apex_code">isVersionable</samp></td>

              <td class="entry" headers="d771236e66" data-title="Type">Boolean</td>

              <td class="entry" headers="d771236e69" data-title="Description"><span class="ph" id="isVersionable"><a name="isVersionable"><!-- --></a>Indicates whether the item type can have
                  versions.</span></td>

              <td class="entry" headers="d771236e72" data-title="Available Version">39.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d771236e63" data-title="Property Name"><samp class="codeph apex_code">url</samp></td>

              <td class="entry" headers="d771236e66" data-title="Type">String</td>

              <td class="entry" headers="d771236e69" data-title="Description"><span class="ph" id="url"><a name="url"><!-- --></a>URL to the detailed information of the item type.</span></td>

              <td class="entry" headers="d771236e72" data-title="Available Version">39.0</td>

            </tr>

          </tbody>

        </table>