---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a94940f7e5560e3cef6ddc96cdb96e4ab8c724282cf23be64f351fac4bead4f5
title: ConnectApi.ManagedContentDeliveryChannelRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_delivery_channel.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_delivery_channel.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1883d96ce3959daca1635f3f04296d2257ada6535c49bb33d321f03eb5c94ece
description: Managed content delivery channel.
---
# ConnectApi.ManagedContentDeliveryChannelRepresentation

Managed content delivery channel.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1045910e35">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1045910e38">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1045910e41">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1045910e44">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1045910e35" data-title="Property Name"><samp class="codeph apex_code">domain</samp></td>

              <td class="entry" headers="d1045910e38" data-title="Type">String</td>

              <td class="entry" headers="d1045910e41" data-title="Description">Domain assigned to the managed content channel.</td>

              <td class="entry" headers="d1045910e44" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1045910e35" data-title="Property Name"><samp class="codeph apex_code">domainName</samp></td>

              <td class="entry" headers="d1045910e38" data-title="Type">String</td>

              <td class="entry" headers="d1045910e41" data-title="Description">Name of the domain assigned to the managed content channel.</td>

              <td class="entry" headers="d1045910e44" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1045910e35" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d1045910e38" data-title="Type">String</td>

              <td class="entry" headers="d1045910e41" data-title="Description">ID of the managed content channel.</td>

              <td class="entry" headers="d1045910e44" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1045910e35" data-title="Property Name"><samp class="codeph apex_code">isDedicated​ContentDelivery</samp></td>

              <td class="entry" headers="d1045910e38" data-title="Type">Boolean</td>

              <td class="entry" headers="d1045910e41" data-title="Description">Specifies whether the channel has off-core dedicated content delivery enabled (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>). Orgs hosted on Hyperforce use off-core dedicated content delivery to deliver content in public channels with high performance and low latency.</td>

              <td class="entry" headers="d1045910e44" data-title="Available Version">63.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1045910e35" data-title="Property Name"><samp class="codeph apex_code">isDomainLocked</samp></td>

              <td class="entry" headers="d1045910e38" data-title="Type">Boolean</td>

              <td class="entry" headers="d1045910e41" data-title="Description">Specifies whether the channel’s domain is locked and can’t be changed (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</td>

              <td class="entry" headers="d1045910e44" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1045910e35" data-title="Property Name"><samp class="codeph apex_code">isSearchable</samp></td>

              <td class="entry" headers="d1045910e38" data-title="Type">Boolean</td>

              <td class="entry" headers="d1045910e41" data-title="Description">Specifies whether the text of the channel's contents is searchable (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</td>

              <td class="entry" headers="d1045910e44" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1045910e35" data-title="Property Name"><samp class="codeph apex_code">name</samp></td>

              <td class="entry" headers="d1045910e38" data-title="Type">String</td>

              <td class="entry" headers="d1045910e41" data-title="Description">Name of the managed content channel.</td>

              <td class="entry" headers="d1045910e44" data-title="Available Version">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1045910e35" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d1045910e38" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#managedContentChannelTypeEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​ChannelType</samp></a></td>

              <td class="entry" headers="d1045910e41" data-title="Description">Type of managed content channel. Values are:<ul class="ul bulletList">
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

              <td class="entry" headers="d1045910e44" data-title="Available Version">62.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [getManagedContentDeliveryChannel(channelId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentDelivery_static_methods.htm#apex_ConnectAPI_ManagedContentDelivery_getManagedContentDeliveryChannel_1 "Get a managed content delivery channel.")