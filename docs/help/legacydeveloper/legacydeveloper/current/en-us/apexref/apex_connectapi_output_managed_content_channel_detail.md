---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 43ba9d170a9312bb67e9eff0c9c936c3e6d8f42a671a92e3057cbb831a922ab9
title: ConnectApi.ManagedContentChannelDetail
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_channel_detail.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_channel_detail.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7881b04845f7b25354b2f4a002ae93d8b05670df2000623a0b7e3c5ddacc515e
description: Managed content channel detail.
---
# ConnectApi.ManagedContentChannelDetail

Managed content channel detail.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1039535e48">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1039535e51">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1039535e54">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1039535e57">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1039535e48" data-title="Property Name"><samp class="codeph apex_code">channelId</samp></td>

              <td class="entry" headers="d1039535e51" data-title="Type">String</td>

              <td class="entry" headers="d1039535e54" data-title="Description"><span class="ph" id="channelId"><a name="channelId"><!-- --></a>ID of the managed content channel.</span></td>

              <td class="entry" headers="d1039535e57" data-title="Available Version">54.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1039535e48" data-title="Property Name"><samp class="codeph apex_code">channelName</samp></td>

              <td class="entry" headers="d1039535e51" data-title="Type">String</td>

              <td class="entry" headers="d1039535e54" data-title="Description"><span class="ph" id="channelName"><a name="channelName"><!-- --></a>Name of the managed content channel.</span></td>

              <td class="entry" headers="d1039535e57" data-title="Available Version">54.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1039535e48" data-title="Property Name"><samp class="codeph apex_code">channelType</samp></td>

              <td class="entry" headers="d1039535e51" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#managedContentChannelTypeEnum"><samp class="codeph apex_code">ConnectApi.​ManagedContent​ChannelType</samp></a></td>

              <td class="entry" headers="d1039535e54" data-title="Description">Type of managed content channel. Values are:<ul class="ul bulletList">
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

              <td class="entry" headers="d1039535e57" data-title="Available Version">54.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1039535e48" data-title="Property Name"><samp class="codeph apex_code">domain</samp></td>

              <td class="entry" headers="d1039535e51" data-title="Type">String</td>

              <td class="entry" headers="d1039535e54" data-title="Description"><span class="ph" id="domain"><a name="domain"><!-- --></a>Domain assigned to the managed content channel.</span></td>

              <td class="entry" headers="d1039535e57" data-title="Available Version">54.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1039535e48" data-title="Property Name"><samp class="codeph apex_code">domainName</samp></td>

              <td class="entry" headers="d1039535e51" data-title="Type">String</td>

              <td class="entry" headers="d1039535e54" data-title="Description"><span class="ph" id="domainName"><a name="domainName"><!-- --></a>Name of the domain assigned to the managed content
                  channel.</span></td>

              <td class="entry" headers="d1039535e57" data-title="Available Version">54.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1039535e48" data-title="Property Name"><samp class="codeph apex_code">isChannelSearchable</samp></td>

              <td class="entry" headers="d1039535e51" data-title="Type">Boolean</td>

              <td class="entry" headers="d1039535e54" data-title="Description"><span class="ph" id="isChannelSearchable"><a name="isChannelSearchable"><!-- --></a>Specifies whether the text of the channel's
                  contents is searchable (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not
                  (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</span></td>

              <td class="entry" headers="d1039535e57" data-title="Available Version">54.0–61.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1039535e48" data-title="Property Name"><samp class="codeph apex_code">isDomainLocked</samp></td>

              <td class="entry" headers="d1039535e51" data-title="Type">Boolean</td>

              <td class="entry" headers="d1039535e54" data-title="Description"><span class="ph" id="isDomainLocked"><a name="isDomainLocked"><!-- --></a>Specifies whether the channel’s domain is locked and
                  can’t be changed (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</span></td>

              <td class="entry" headers="d1039535e57" data-title="Available Version">54.0–61.0</td>

            </tr>

          </tbody>

        </table>