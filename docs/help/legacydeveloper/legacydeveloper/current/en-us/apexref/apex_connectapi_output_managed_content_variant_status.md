---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8a3cfe0ad1a4d1f02bfeddc5d89336190ca306ca47d17f10fe5be4be30ccec6c
title: ConnectApi.ManagedContentVariantStatusOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_variant_status.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_variant_status.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4db4f95d30ef8ba81aba4f7e08ff11ab1376681d0dff270d186298fcc4d4e8f7
description: Information about a managed content variant's status in the authoring space.
---
# ConnectApi.ManagedContentVariantStatusOutput

Information about a managed content variant's status in the authoring space.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1071926e26">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1071926e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1071926e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1071926e32">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1071926e26" data-title="Property Name"><samp class="codeph apex_code">label</samp></td>
              <td class="entry" headers="d1071926e28" data-title="Type">String</td>
              <td class="entry" headers="d1071926e30" data-title="Description">Localized label for the status.</td>
              <td class="entry" headers="d1071926e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1071926e26" data-title="Property Name"><samp class="codeph apex_code">status</samp></td>
              <td class="entry" headers="d1071926e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ManagedContentVariantStatusEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​VariantStatus</samp></a></td>
              <td class="entry" headers="d1071926e30" data-title="Description">Status of the managed content variant.
                Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">Draft</samp>—Content isn’t published.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Published</samp>—Content is published and available for use in your live sites.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Revised</samp>—Content that’s published and edited. Publish this content to make the changes available for use in your live sites.
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d1071926e32" data-title="Available Version">60.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.ManagedContentDocument](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_document.htm "Information about a piece of managed content in an authoring space.")
- [ConnectApi.ManagedContentVariant](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_variant.htm "Managed content variant.")