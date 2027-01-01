---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 11736d4bc5c987981c0304e02d5bf9dcca9e98c57a3c8f1d56455ec4af5ebdc9
title: ConnectApi.CommentCapabilities
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_comment_capabilities.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_comment_capabilities.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ba64f0003bee67714784a9452812b186f907c9b9062b9b04c6d8d7b84f41a0e
description: A set of capabilities on a comment.
---
# ConnectApi.CommentCapabilities

A set of capabilities on a comment.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d891165e48">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d891165e51">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d891165e54">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d891165e57">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d891165e48" data-title="Property Name"><samp class="codeph apex_code">comments</samp></td>

              <td class="entry" headers="d891165e51" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_comments_capability.htm" title="If a feed element or comment has this capability, the context user can add a comment to it.">ConnectApi.CommentsCapability</a></samp></td>

              <td class="entry" headers="d891165e54" data-title="Description"><span class="ph" id="comments"><a name="comments"><!-- --></a>If a comment has this capability, it has threaded
                  comments.</span></td>

              <td class="entry" headers="d891165e57" data-title="Available Version">44.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d891165e48" data-title="Property Name"><samp class="codeph apex_code">content</samp></td>

              <td class="entry" headers="d891165e51" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_content_capability.htm#apex_connectapi_output_content_capability" title="If a comment has this capability, it has a file attachment.">ConnectApi.ContentCapability</a></samp></td>

              <td class="entry" headers="d891165e54" data-title="Description">If a comment has this capability, it has a file attachment.<p class="p" id="contentCapabilityFieldsNull"><a name="contentCapabilityFieldsNull"><!-- --></a>Most <samp class="codeph apex_code">ConnectApi.ContentCapability</samp> properties are null if the content has
                  been deleted from the feed element or if the access has changed to
                  private.</p>
              </td>

              <td class="entry" headers="d891165e57" data-title="Available Version">32.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d891165e48" data-title="Property Name"><samp class="codeph apex_code">edit</samp></td>

              <td class="entry" headers="d891165e51" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_edit_capability.htm" title="If a feed element or comment has this capability, users who have permission can edit it.">ConnectApi.EditCapability</a></samp></td>

              <td class="entry" headers="d891165e54" data-title="Description"><span class="ph" id="commentEdit"><a name="commentEdit"><!-- --></a>If a comment has this capability, users who have
                  permission can edit it.</span></td>

              <td class="entry" headers="d891165e57" data-title="Available Version">34.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d891165e48" data-title="Property Name"><samp class="codeph apex_code">feedEntityShare</samp></td>

              <td class="entry" headers="d891165e51" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_entity_share_capability.htm" title="If a feed element or comment has this capability, a feed entity is shared with it.">ConnectApi.FeedEntityShareCapability</a></samp></td>

              <td class="entry" headers="d891165e54" data-title="Description"><span class="ph" id="feedEntityShare"><a name="feedEntityShare"><!-- --></a>If a comment has this capability, a feed entity is
                  shared with it.</span></td>

              <td class="entry" headers="d891165e57" data-title="Available Version">42.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d891165e48" data-title="Property Name"><samp class="codeph apex_code">record</samp></td>

              <td class="entry" headers="d891165e51" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_record_capability.htm" title="If a comment has this capability, it has a record attachment.">ConnectApi.RecordCapability</a></samp></td>

              <td class="entry" headers="d891165e54" data-title="Description">If a comment has this capability, it has a record attachment.</td>

              <td class="entry" headers="d891165e57" data-title="Available Version">42.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d891165e48" data-title="Property Name"><samp class="codeph apex_code">status</samp></td>

              <td class="entry" headers="d891165e51" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_status_capability.htm" title="If a feed post or comment has this capability, it has a status that determines its visibility.">ConnectApi.StatusCapability</a></samp></td>

              <td class="entry" headers="d891165e54" data-title="Description"><span class="ph" id="commentStatus"><a name="commentStatus"><!-- --></a>If a comment has this capability, it has a status that
                  determines its visibility.</span></td>

              <td class="entry" headers="d891165e57" data-title="Available Version">38.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d891165e48" data-title="Property Name"><samp class="codeph apex_code">upDownVote</samp></td>

              <td class="entry" headers="d891165e51" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_up_down_vote_capability.htm" title="If a feed post or comment has this capability, users can upvote or downvote it.">ConnectApi.UpDownVoteCapability</a></samp></td>

              <td class="entry" headers="d891165e54" data-title="Description"><span class="ph" id="upDownVote"><a name="upDownVote"><!-- --></a>If a comment has this capability, users can upvote or
                  downvote it.</span></td>

              <td class="entry" headers="d891165e57" data-title="Available Version">41.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d891165e48" data-title="Property Name"><samp class="codeph apex_code">verified</samp></td>

              <td class="entry" headers="d891165e51" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_verified_capability.htm" title="If a comment has this capability, users with permission can mark it as verified or unverified.">ConnectApi.VerifiedCapability</a></samp></td>

              <td class="entry" headers="d891165e54" data-title="Description">If a comment has this capability, users with permission can mark it as verified or unverified.</td>

              <td class="entry" headers="d891165e57" data-title="Available Version">41.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.Comment](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_comment.htm "A comment.")