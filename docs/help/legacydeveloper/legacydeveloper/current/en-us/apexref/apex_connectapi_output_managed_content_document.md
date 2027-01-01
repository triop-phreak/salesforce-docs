---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: dfabd607bad0c82b1d22cf93196d9946284ef6be71f2cdce0de2e801f06b4976
title: ConnectApi.ManagedContentDocument
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_document.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_document.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 357692a48156dc63a1245952b10b89e6e053fb845915f7576f5ec7642e8346ed
description: Information about a piece of managed content in an authoring space.
---
# ConnectApi.ManagedContentDocument

Information about a piece of managed content in an authoring space.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1051993e26">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1051993e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1051993e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1051993e32">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">apiName</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">String</td>

              <td class="entry" headers="d1051993e30" data-title="Description">API name of the managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">contentBody</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map" title="Contains methods for the Map collection type.">Map</a>&lt;String,
                Object&gt;
              </td>

              <td class="entry" headers="d1051993e30" data-title="Description">Map of properties of the managed content with their values.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">contentFqn</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">String</td>

              <td class="entry" headers="d1051993e30" data-title="Description">Fully qualified name (FQN) of the managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">64.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">contentKey</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">String</td>

              <td class="entry" headers="d1051993e30" data-title="Description">Globally unique identifier (GUID) for the managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">contentSpace</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_space_summary.htm" title="Information about the managed content space."><samp class="codeph apex_code">ConnectApi.​ManagedContent​SpaceSummary</samp></a></td>

              <td class="entry" headers="d1051993e30" data-title="Description">Content space of the managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">contentType</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_type_summary.htm" title="Managed content type."><samp class="codeph apex_code">ConnectApi.​ManagedContent​TypeSummary</samp></a></td>

              <td class="entry" headers="d1051993e30" data-title="Description">Type of managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">contentVersion</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">Integer</td>

              <td class="entry" headers="d1051993e30" data-title="Description">Content version of the managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">66.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">createdBy</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_user_summary.htm" title="Information about the user who created or modified the content."><samp class="codeph apex_code">ConnectApi.​ManagedContent​UserSummary</samp></a></td>

              <td class="entry" headers="d1051993e30" data-title="Description">User who created the managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">createdDate</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">Datetime</td>

              <td class="entry" headers="d1051993e30" data-title="Description">Date when the managed content was created.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">externalId</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">String</td>

              <td class="entry" headers="d1051993e30" data-title="Description">External ID of the managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">folder</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_folder_summary.htm" title="Information about the managed content folder."><samp class="codeph apex_code">ConnectApi.​ManagedContent​FolderSummary</samp></a></td>

              <td class="entry" headers="d1051993e30" data-title="Description">Folder of the managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">isPublished</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">Boolean</td>

              <td class="entry" headers="d1051993e30" data-title="Description">Specifies whether the managed content variant is published to a channel
                (<samp class="codeph nolang">true</samp>) or not (<samp class="codeph nolang">false</samp>).</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">language</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">String</td>

              <td class="entry" headers="d1051993e30" data-title="Description">Language locale of the managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">lastModifiedBy</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_user_summary.htm" title="Information about the user who created or modified the content."><samp class="codeph apex_code">ConnectApi.​ManagedContent​UserSummary</samp></a></td>

              <td class="entry" headers="d1051993e30" data-title="Description">User who last modified the managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">lastModifiedDate</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">Datetime</td>

              <td class="entry" headers="d1051993e30" data-title="Description">Date when the managed content was last modified.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">managedContentId</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">String</td>

              <td class="entry" headers="d1051993e30" data-title="Description">ID of the managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">managedContent​VariantId</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">String</td>

              <td class="entry" headers="d1051993e30" data-title="Description">Managed content variant ID.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">managedContent​VersionId</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">String</td>

              <td class="entry" headers="d1051993e30" data-title="Description">Managed content version ID.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">source</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#managedContentGenerationSourceEnum"><samp class="codeph apex_code">ConnectApi.ManagedContentGenerationSource</samp></a></td>

              <td class="entry" headers="d1051993e30" data-title="Description">Source of the managed content.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">AI</samp></li>

                  <li class="li"><samp class="codeph apex_code">User</samp></li>

                </ul>
              </td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">68.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">status</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_variant_status.htm" title="Information about a managed content variant's status in the authoring space."><samp class="codeph apex_code">ConnectApi.​ManagedContent​VariantStatus​Output</samp></a></td>

              <td class="entry" headers="d1051993e30" data-title="Description">Status of the managed content variant.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">title</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">String</td>

              <td class="entry" headers="d1051993e30" data-title="Description">Title of the managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">urlName</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">String</td>

              <td class="entry" headers="d1051993e30" data-title="Description">URL name of the managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">variantVersion</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">Integer</td>

              <td class="entry" headers="d1051993e30" data-title="Description">Variant version of the managed content.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">66.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1051993e26" data-title="Property Name"><samp class="codeph apex_code">versionNumber</samp></td>

              <td class="entry" headers="d1051993e28" data-title="Type">String</td>

              <td class="entry" headers="d1051993e30" data-title="Description">Version number of the managed content. In version 66.0 and later, use <samp class="codeph apex_code">contentVersion</samp> and <samp class="codeph apex_code">variantVersion</samp> for version information.</td>

              <td class="entry" headers="d1051993e32" data-title="Available Version">60.0–65.0</td>

            </tr>

          </tbody>
        </table>

#### See Also

- [getManagedContentSingleItemContent(contentSpaceId, contentTypeFQN)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_getManagedContentSingleItemContent_1 "Get a single managed content item for a managed content space.")