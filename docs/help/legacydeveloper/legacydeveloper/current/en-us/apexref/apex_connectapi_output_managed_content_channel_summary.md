---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 64a73609a4a6f0dbcc24c6544defcac24ca8055437e840b4b76e5359072be813
title: ConnectApi.ManagedContentChannelSummary
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_channel_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_channel_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41bfe5618bf58a727dc521af987392bd474734bb8fdde54ab2b5299788659ed6
description: Managed content channel.
---
# ConnectApi.ManagedContentChannelSummary

Managed content channel.

Subclass of [ConnectApi.AbstractManagedContentChannelRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_managed_content_channel.htm "Managed content channel.") in version 62.0 and later

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1040756e46">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1040756e49">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1040756e52">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1040756e55">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1040756e46" data-title="Property Name"><samp class="codeph apex_code">domainUrl</samp></td>

              <td class="entry" headers="d1040756e49" data-title="Type">String</td>

              <td class="entry" headers="d1040756e52" data-title="Description"><span class="ph" id="domainUrl"><a name="domainUrl"><!-- --></a>Domain URL of the channel.</span></td>

              <td class="entry" headers="d1040756e55" data-title="Available Version">55.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1040756e46" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d1040756e49" data-title="Type">String</td>

              <td class="entry" headers="d1040756e52" data-title="Description">ID of the managed content channel.</td>

              <td class="entry" headers="d1040756e55" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1040756e46" data-title="Property Name"><samp class="codeph apex_code">name</samp></td>

              <td class="entry" headers="d1040756e49" data-title="Type">String</td>

              <td class="entry" headers="d1040756e52" data-title="Description"><span class="ph" id="name"><a name="name"><!-- --></a>Name of the managed content channel.</span></td>

              <td class="entry" headers="d1040756e55" data-title="Available Version">54.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1040756e46" data-title="Property Name"><samp class="codeph apex_code">resourceUrl</samp></td>

              <td class="entry" headers="d1040756e49" data-title="Type">String</td>

              <td class="entry" headers="d1040756e52" data-title="Description"><span class="ph" id="resourceUrl"><a name="resourceUrl"><!-- --></a>Resource URL to complete information of the
                  channel.</span></td>

              <td class="entry" headers="d1040756e55" data-title="Available Version">54.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1040756e46" data-title="Property Name"><samp class="codeph apex_code">target</samp></td>

              <td class="entry" headers="d1040756e49" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_channel_target_entity_summary.htm" title="Target site associated with the channel."><samp class="codeph apex_code">ConnectApi.​ManagedContent​ChannelTarget​Summary</samp></a></td>

              <td class="entry" headers="d1040756e52" data-title="Description"><span class="ph" id="targetEntity"><a name="targetEntity"><!-- --></a>Target site associated with the channel.</span></td>

              <td class="entry" headers="d1040756e55" data-title="Available Version">54.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1040756e46" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d1040756e49" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#managedContentChannelTypeEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​ChannelType</samp></a></td>

              <td class="entry" headers="d1040756e52" data-title="Description">Type of managed content channel. Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">CloudToCloud</samp>—Cloud-to-Cloud
                    integrated channel.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">Community</samp>—Experience Cloud site
                    channel.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">ConnectedApp</samp>—Channel served by
                    a connected app.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">PublicUnauthenticated</samp>—Public
                    channel. All published content is publicly available.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">UserPermission</samp>—Channel backed
                    by a system permission. All published content is available only to users with
                    the permission.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">WebApp</samp>—Channel served by a web
                    app.
                  </li>

                </ul>
              </td>

              <td class="entry" headers="d1040756e55" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1040756e46" data-title="Property Name"><samp class="codeph apex_code">url</samp></td>

              <td class="entry" headers="d1040756e49" data-title="Type">String</td>

              <td class="entry" headers="d1040756e52" data-title="Description">URL to the channel resource.</td>

              <td class="entry" headers="d1040756e55" data-title="Available Version">62.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.ManagedContentDeliveryDocument](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_document.htm "Managed content in delivery scope.")
- [ConnectApi.ManagedContentCollectionItems](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_collection_items.htm "Managed content collection Items.")
- [ConnectApi.ManagedContentDeliveryDocumentCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_document_collection.htm "Managed content delivery document collection.")