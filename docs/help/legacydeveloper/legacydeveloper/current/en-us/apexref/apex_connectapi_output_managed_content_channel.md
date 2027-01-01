---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d26681961d3f7401b9dcbf88db95c533b0217fa4b83886a6c474f2d697747c1e
title: ConnectApi.ManagedContentChannel
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_channel.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_channel.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66cc4bb6a251cf4d95010a630f002ff2e97afe0151daf8c78328fa1e11412079
description: Managed content channel.
---
# ConnectApi.ManagedContentChannel

Managed content channel.

Subclass of [ConnectApi.AbstractManagedContentChannelRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_managed_content_channel.htm "Managed content channel.") in version 62.0 and later

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1036990e46">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1036990e49">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1036990e52">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1036990e55">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph ">cacheControlMaxAge</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type">Long</td>

              <td class="entry" headers="d1036990e52" data-title="Description"><span class="ph" id="cacheControlMaxAge"><a name="cacheControlMaxAge"><!-- --></a>HTTP cache control max age response header for
                  content delivered from the channel.</span></td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">55.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">channelId</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type">String</td>

              <td class="entry" headers="d1036990e52" data-title="Description"><span class="ph" id="channelId"><a name="channelId"><!-- --></a>ID of the managed content channel.</span></td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">48.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">channelName</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type">String</td>

              <td class="entry" headers="d1036990e52" data-title="Description"><span class="ph" id="channelName"><a name="channelName"><!-- --></a>Name of the managed content channel.</span></td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">48.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">channelType</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#managedContentChannelTypeEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​ChannelType</samp></a></td>

              <td class="entry" headers="d1036990e52" data-title="Description">Type of managed content channel. Values are:<ul class="ul bulletList">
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

              <td class="entry" headers="d1036990e55" data-title="Available Version">48.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">domain</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type">String</td>

              <td class="entry" headers="d1036990e52" data-title="Description"><span class="ph" id="domain"><a name="domain"><!-- --></a>ID or name of the domain assigned to the channel.</span></td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">52.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">domainId</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type">String</td>

              <td class="entry" headers="d1036990e52" data-title="Description">
                <span class="ph" id="domainId"><a name="domainId"><!-- --></a>ID of the domain assigned to the channel.</span>
                <p class="p" id="domainIdMaxVersion"><a name="domainIdMaxVersion"><!-- --></a>In version 52.0 and later, this information is returned in
                  the <samp class="codeph apex_code">domain</samp> property.</p>
              </td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">50.0–51.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">domainName</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type">String</td>

              <td class="entry" headers="d1036990e52" data-title="Description"><span class="ph" id="domainName"><a name="domainName"><!-- --></a>Name of the domain assigned to the channel.</span></td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">50.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type">String</td>

              <td class="entry" headers="d1036990e52" data-title="Description">ID of the managed content channel.</td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">isChannelSearchable</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type">Boolean</td>

              <td class="entry" headers="d1036990e52" data-title="Description"><span class="ph" id="isChannelSearchable"><a name="isChannelSearchable"><!-- --></a>Specifies whether the text contents of the channel
                  are searchable (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</span></td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">48.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">isDedicated​ContentDelivery</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type">Boolean</td>

              <td class="entry" headers="d1036990e52" data-title="Description">Specifies whether the channel has off-core dedicated content delivery enabled (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>). Orgs hosted on Hyperforce use off-core dedicated content delivery to deliver content in public channels with high performance and low latency.</td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">63.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">isDomainLocked</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type">Boolean</td>

              <td class="entry" headers="d1036990e52" data-title="Description"><span class="ph" id="isDomainLocked"><a name="isDomainLocked"><!-- --></a>Specifies whether the domain is locked and can’t be
                  changed (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</span></td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">50.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">isSearchable</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type">Boolean</td>

              <td class="entry" headers="d1036990e52" data-title="Description">Specifies whether the text contents of the channel are searchable (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">managedContent​ChannelDomain</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_channel_domain.htm" title="Domain associated with a managed content channel."><samp class="codeph apex_code">ConnectApi.​ManagedContent​ChannelDomain​Representation</samp></a></td>

              <td class="entry" headers="d1036990e52" data-title="Description">Domain associated with the channel.</td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">mediaCacheControl​MaxAge</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type">Long</td>

              <td class="entry" headers="d1036990e52" data-title="Description"><span class="ph" id="mediaCacheControlMaxAge"><a name="mediaCacheControlMaxAge"><!-- --></a>HTTP cache control max age response header for
                  media delivered from the channel.</span></td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">name</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type">String</td>

              <td class="entry" headers="d1036990e52" data-title="Description">Name of the managed content channel.</td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">targetId</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type">String</td>

              <td class="entry" headers="d1036990e52" data-title="Description">ID of the target associated with the channel.</td>

              <td class="entry" headers="d1036990e55" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1036990e46" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d1036990e49" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#managedContentChannelTypeEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​ChannelType</samp></a></td>

              <td class="entry" headers="d1036990e52" data-title="Description">Type of managed content channel. Values are:<ul class="ul bulletList">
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

              <td class="entry" headers="d1036990e55" data-title="Available Version">62.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.ManagedContentChannelCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_channel_collection.htm "Collection of managed content channels.")
- [postManagedContentChannel(ManagedContentCreateInputParam)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentChannels_static_methods.htm#apex_ConnectAPI_ManagedContentChannels_postManagedContentChannel_2 "Create a managed content channel.")
- [getManagedContentChannel(channelId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentChannels_static_methods.htm#apex_ConnectAPI_ManagedContentChannels_getManagedContentChannel_2 "Get a managed content channel.")
- [patchManagedContentChannel(channelId, ManagedContentChannelInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentChannels_static_methods.htm#apex_ConnectAPI_ManagedContentChannels_patchManagedContentChannel_3 "Update a managed content channel.")