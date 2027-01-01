---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: bc2bca3c47a27f848ce482c180da08bca184bdf1689bb5794276e6feb7adfe6d
title: ConnectApi.BannerCapability
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_banner_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_banner_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef68b7aa8f5930db6fc6aa1fb8a73f221e21b6f354639b1a8c9c846d5d355db0
description: If a feed element has this capability, it has a banner motif and style.
---
# ConnectApi.BannerCapability

If a feed element has this capability, it has a banner motif and style.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capability.htm "A feed element capability, which defines the characteristics of a feed element.").

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d818938e50">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d818938e53">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d818938e56">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d818938e59">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d818938e50" data-title="Property Name"><samp class="codeph nolang">motif</samp></td>

              <td class="entry" headers="d818938e53" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_motif.htm" title="The motif properties contain URLs for small, medium, and large icons that indicate the Salesforce record type. Common record types are files, users, and groups, but all record types have a set of motif icons. Custom object records use their tab style icon. All icons are available to unauthenticated users so that, for example, you can display the motif icons in an email. The motif can also contain the record type’s base color.">ConnectApi.Motif</a></samp></td>

              <td class="entry" headers="d818938e56" data-title="Description">A banner motif.</td>

              <td class="entry" headers="d818938e59" data-title="Available Version">31.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d818938e50" data-title="Property Name"><samp class="codeph nolang">style</samp></td>

              <td class="entry" headers="d818938e53" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#BannerStyleEnum">ConnectApi.BannerStyle</a></samp></td>

              <td class="entry" headers="d818938e56" data-title="Description">Decorates a feed item with a color and set of icons. Possible value:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">Announcement</samp>—An announcement displays in a designated location in the Salesforce UI until 11:59 p.m. on its expiration date, unless it’s deleted or replaced by another announcement.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d818938e59" data-title="Available Version">31.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capabilities.htm "A container for all capabilities that can be included with a feed element.")