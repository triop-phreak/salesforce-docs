---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4cc509fc0c2e92099aaebb0766a86d2916237b3352c3d0861e8059df54d0ba37
title: ConnectApi.ManagedContentProvider
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_provider.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_provider.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ca36372145fa0fe66ea2dd19beb5a1e067954ad56a3ca3e06e4ecd7d50bdd56
description: Information about a managed content provider.
---
# ConnectApi.ManagedContentProvider

Information about a managed content provider.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1061755e26">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1061755e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1061755e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1061755e32">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1061755e26" data-title="Property Name"><samp class="codeph apex_code">componentDefinition</samp></td>

              <td class="entry" headers="d1061755e28" data-title="Type">String</td>

              <td class="entry" headers="d1061755e30" data-title="Description">Provider lightning component definition.</td>

              <td class="entry" headers="d1061755e32" data-title="Available Version">65.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1061755e26" data-title="Property Name"><samp class="codeph apex_code">icon</samp></td>

              <td class="entry" headers="d1061755e28" data-title="Type">String</td>

              <td class="entry" headers="d1061755e30" data-title="Description">Icon of the dropdown menu item.</td>

              <td class="entry" headers="d1061755e32" data-title="Available Version">65.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1061755e26" data-title="Property Name"><samp class="codeph apex_code">label</samp></td>

              <td class="entry" headers="d1061755e28" data-title="Type">String</td>

              <td class="entry" headers="d1061755e30" data-title="Description">Label of the dropdown menu item.</td>

              <td class="entry" headers="d1061755e32" data-title="Available Version">65.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1061755e26" data-title="Property Name"><samp class="codeph apex_code">providerId</samp></td>

              <td class="entry" headers="d1061755e28" data-title="Type">String</td>

              <td class="entry" headers="d1061755e30" data-title="Description">ID of the provider.</td>

              <td class="entry" headers="d1061755e32" data-title="Available Version">65.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1061755e26" data-title="Property Name"><samp class="codeph apex_code">providerInstances</samp></td>

              <td class="entry" headers="d1061755e28" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_provider_instance.htm" title="Information about a managed content provider instance."><samp class="codeph apex_code">ConnectApi.​ManagedContent​ProviderInstance</samp></a>&gt;
              </td>

              <td class="entry" headers="d1061755e30" data-title="Description">Instances of the provider.</td>

              <td class="entry" headers="d1061755e32" data-title="Available Version">65.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1061755e26" data-title="Property Name"><samp class="codeph apex_code">providerLightning​ComponentId</samp></td>

              <td class="entry" headers="d1061755e28" data-title="Type">String</td>

              <td class="entry" headers="d1061755e30" data-title="Description">ID of the dropdown menu item.</td>

              <td class="entry" headers="d1061755e32" data-title="Available Version">65.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1061755e26" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d1061755e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ManagedContentProviderTypeEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​ProviderType</samp></a></td>

              <td class="entry" headers="d1061755e30" data-title="Description">Type of managed content provider. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">DigitalAssetManager</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d1061755e32" data-title="Available Version">65.0</td>

            </tr>

          </tbody>
        </table>

#### See Also

- [ConnectApi.ManagedContentProviderCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_provider_collection.htm "Collection of managed content providers.")