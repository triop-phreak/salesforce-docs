---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9830dcecb663edadc8f3f73cf8db83c3707e2824f6d49f7fbc84188e2e3b111b
title: ConnectApi.MentionSegment
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_mention_msg_seg.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_mention_msg_seg.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5b83f1c882ed23798d399611d5c4967f8f8acace2926489ab5a88b46d3db7c5
description: Mention segment.
---
# ConnectApi.MentionSegment

Mention segment.

Subclass of [ConnectApi.MessageSegment](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_msg_seg.htm "Message segment.").

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1080593e57">Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1080593e60">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1080593e63">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1080593e66">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1080593e57" data-title="Name"><samp class="codeph apex_code">accessible</samp></td>

              <td class="entry" headers="d1080593e60" data-title="Type">Boolean</td>

              <td class="entry" headers="d1080593e63" data-title="Description">Specifies whether the mentioned user or group can see the post in which they are
                mentioned (<samp class="codeph nolang">true</samp>) or not (<samp class="codeph nolang">false</samp>).</td>

              <td class="entry" headers="d1080593e66" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1080593e57" data-title="Name"><samp class="codeph apex_code">name</samp></td>

              <td class="entry" headers="d1080593e60" data-title="Type">String</td>

              <td class="entry" headers="d1080593e63" data-title="Description">Name of the mentioned user or group.</td>

              <td class="entry" headers="d1080593e66" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1080593e57" data-title="Name"><samp class="codeph apex_code">record</samp></td>

              <td class="entry" headers="d1080593e60" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_actorWithIdOutput.htm" title="Actor with ID.">ConnectApi.​ActorWithId</a></samp></td>

              <td class="entry" headers="d1080593e63" data-title="Description">Information about the mentioned user or group.</td>

              <td class="entry" headers="d1080593e66" data-title="Available Version">29.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1080593e57" data-title="Name"><samp class="codeph apex_code">user</samp></td>

              <td class="entry" headers="d1080593e60" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm" title="User summary.">ConnectApi.​User​Summary</a></samp></td>

              <td class="entry" headers="d1080593e63" data-title="Description">Information about the mentioned user. <strong class="ph b">Important:</strong> In versions 29.0 and later, use the <samp class="codeph nolang">record</samp> property.</td>

              <td class="entry" headers="d1080593e66" data-title="Available Version">28.0 only<p class="p">In versions before 29.0, if the mention is not a user, the mention is in a
                  <samp class="codeph apex_code">ConnectApi.TextSegment</samp> object.
                </p>
              </td>

            </tr>

          </tbody>

        </table>