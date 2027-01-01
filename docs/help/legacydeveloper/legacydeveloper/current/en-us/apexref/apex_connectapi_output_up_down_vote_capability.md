---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c5373a198e8697749e5c9915a0e1ba0e9040bc02567c6e90560b1f1ce18e024a
title: ConnectApi.UpDownVoteCapability
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_up_down_vote_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_up_down_vote_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2154b2fdc02cbb8b4e8980f71a78fe3654914714c1e2ddc2f2b1d0c391413d71
description: If a feed post or comment has this capability, users can upvote or downvote it.
---
# ConnectApi.UpDownVoteCapability

If a feed post or comment has this capability, users can upvote or downvote it.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capability.htm "A feed element capability, which defines the characteristics of a feed element.").

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1248817e47">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1248817e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1248817e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1248817e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1248817e47" data-title="Property Name"><samp class="codeph apex_code">downVoteCount</samp></td>

              <td class="entry" headers="d1248817e50" data-title="Type">Long</td>

              <td class="entry" headers="d1248817e53" data-title="Description"><span class="ph" id="downVoteCount"><a name="downVoteCount"><!-- --></a>Number of downvotes.</span></td>

              <td class="entry" headers="d1248817e56" data-title="Available Version">41.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1248817e47" data-title="Property Name"><samp class="codeph apex_code">myVote</samp></td>

              <td class="entry" headers="d1248817e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#UpDownVoteEnum"><samp class="codeph apex_code">ConnectApi.​UpDownVoteValue</samp></a></td>

              <td class="entry" headers="d1248817e53" data-title="Description">
                <span class="ph" id="myVote"><a name="myVote"><!-- --></a>Specifies the context user’s vote. Values are:</span>
                <ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Down</samp></li>
                  <li class="li"><samp class="codeph apex_code">None</samp></li>
                  <li class="li"><samp class="codeph apex_code">Up</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d1248817e56" data-title="Available Version">41.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1248817e47" data-title="Property Name"><samp class="codeph apex_code">upVoteCount</samp></td>

              <td class="entry" headers="d1248817e50" data-title="Type">Long</td>

              <td class="entry" headers="d1248817e53" data-title="Description"><span class="ph" id="upVoteCount"><a name="upVoteCount"><!-- --></a>Number of upvotes.</span></td>

              <td class="entry" headers="d1248817e56" data-title="Available Version">41.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.CommentCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_comment_capabilities.htm "A set of capabilities on a comment.")
- [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capabilities.htm "A container for all capabilities that can be included with a feed element.")