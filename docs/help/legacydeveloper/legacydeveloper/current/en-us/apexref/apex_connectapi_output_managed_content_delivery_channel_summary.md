---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7873001647410a78387b67d64bcdb3e5536517261260daf3952c09170dfe03dc
title: ConnectApi.ManagedContentDeliveryChannelSummaryRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_delivery_channel_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_channel_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04d489a4e259c9719eed2895489194784bca46e82b9adad2e4e4aff268a4b078
description: Summary information of a managed content delivery channel.
---
# ConnectApi.ManagedContentDeliveryChannelSummaryRepresentation

Summary information of a managed content delivery channel.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1046841e26">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1046841e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1046841e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1046841e32">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1046841e26" data-title="Property Name"><samp class="codeph apex_code">domainUrl</samp></td>
              <td class="entry" headers="d1046841e28" data-title="Type">String</td>
              <td class="entry" headers="d1046841e30" data-title="Description">Domain URL of the channel.</td>
              <td class="entry" headers="d1046841e32" data-title="Available Version">62.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1046841e26" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>
              <td class="entry" headers="d1046841e28" data-title="Type">String</td>
              <td class="entry" headers="d1046841e30" data-title="Description">ID of the managed content delivery channel.</td>
              <td class="entry" headers="d1046841e32" data-title="Available Version">62.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1046841e26" data-title="Property Name"><samp class="codeph apex_code">name</samp></td>
              <td class="entry" headers="d1046841e28" data-title="Type">String</td>
              <td class="entry" headers="d1046841e30" data-title="Description">Name of the managed content channel.</td>
              <td class="entry" headers="d1046841e32" data-title="Available Version">62.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1046841e26" data-title="Property Name"><samp class="codeph apex_code">resourceUrl</samp></td>
              <td class="entry" headers="d1046841e28" data-title="Type">String</td>
              <td class="entry" headers="d1046841e30" data-title="Description">Resource URL to complete information of the channel.</td>
              <td class="entry" headers="d1046841e32" data-title="Available Version">62.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1046841e26" data-title="Property Name"><samp class="codeph apex_code">target</samp></td>
              <td class="entry" headers="d1046841e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_channel_target_entity_summary.htm" title="Target site associated with the channel."><samp class="codeph apex_code">ConnectApi.​ManagedContent​ChannelTarget​Summary</samp></a></td>
              <td class="entry" headers="d1046841e30" data-title="Description">Target site associated with the channel.</td>
              <td class="entry" headers="d1046841e32" data-title="Available Version">62.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1046841e26" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>
              <td class="entry" headers="d1046841e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#managedContentChannelTypeEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​ChannelType</samp></a></td>
              <td class="entry" headers="d1046841e30" data-title="Description">Type of managed content channel. Values are:<ul class="ul bulletList">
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
              <td class="entry" headers="d1046841e32" data-title="Available Version">62.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.ManagedContentDeliveryDocumentCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_document_collection.htm "Managed content delivery document collection.")
- [ConnectApi.ManagedContentDeliveryDocument](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_document.htm "Managed content in delivery scope.")
- [ConnectApi.ManagedContentCollectionItems](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_collection_items.htm "Managed content collection Items.")
- [ConnectApi.ManagedContentDeliveryRendition](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_rendition.htm "Managed content rendition for delivery.")