---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 26fdb37224663e11de390cc5cfec5451cc65ee3e7b0640a09161ff102348a5c0
title: ConnectApi.UserActivitySummary
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_abstract_user_activity_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_user_activity_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3b99e54d411971c13e3f88382eae1cd4f244ebd96ad7da61bbf7494abffcb95
description: User activity summary.
---
# ConnectApi.UserActivitySummary

User activity summary.

This class is abstract.

Superclass of:

- [ConnectApi.CommentSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_comment_summary.htm "Summary of the comment.")
- [ConnectApi.FeedPostSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_post_summary.htm "Summary of the post.")
- [ConnectApi.FeedReadSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_read_summary.htm "Summary of the feed that was read.")
- [ConnectApi.TopicEndorsementSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_topic_endorsement_summary.htm "Topic endorsement summary.")
- [ConnectApi.UserFeedEntityActivitySummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_feed_entity_activity_summary.htm "User feed entity activity summary.")

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d781763e90">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d781763e93">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d781763e96">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d781763e99">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d781763e90" data-title="Property Name"><samp class="codeph apex_code">activityDate</samp></td>

              <td class="entry" headers="d781763e93" data-title="Type">Datetime</td>

              <td class="entry" headers="d781763e96" data-title="Description"><span class="ph" id="activityDate"><a name="activityDate"><!-- --></a>Date of the user activity.</span></td>

              <td class="entry" headers="d781763e99" data-title="Available Version">42.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d781763e90" data-title="Property Name"><samp class="codeph apex_code">activityType</samp></td>

              <td class="entry" headers="d781763e93" data-title="Type">String</td>

              <td class="entry" headers="d781763e96" data-title="Description">Type of user activity.
                Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Bookmark</samp>—User bookmarked a post.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">ChatterActivity</samp>—Total counts of posts and comments made and likes and comments received for a user.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">ChatterLike</samp>—User liked a post or comment.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Comment</samp>—User commented on a post.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">CompanyVerify</samp>—User verified comment.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">DownVote</samp>—User downvoted a post or comment.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">FeedEntityRead</samp>—User read a post.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">FeedRead</samp>—User read a feed.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Mute</samp>—User muted a post.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Post</samp>—User made a post.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">TopicEndorsement</samp>—User endorsed another user on a topic or received endorsement on a topic.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">UpVote</samp>—User upvoted a post or comment.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d781763e99" data-title="Available Version">42.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d781763e90" data-title="Property Name"><samp class="codeph apex_code">activityUrl</samp></td>

              <td class="entry" headers="d781763e93" data-title="Type">String</td>

              <td class="entry" headers="d781763e96" data-title="Description"><span class="ph" id="activityUrl"><a name="activityUrl"><!-- --></a>URL to the user activity.</span></td>

              <td class="entry" headers="d781763e99" data-title="Available Version">42.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d781763e90" data-title="Property Name"><samp class="codeph apex_code">community</samp></td>

              <td class="entry" headers="d781763e93" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_community_summary.htm#apex_connectapi_output_community_summary" title="Summary of an Experience Cloud site."><samp class="codeph apex_code">ConnectApi.​CommunitySummary</samp></a></td>

              <td class="entry" headers="d781763e96" data-title="Description"><span class="ph" id="community"><a name="community"><!-- --></a>Experience Cloud site in which the user performed the
                  activity.</span></td>

              <td class="entry" headers="d781763e99" data-title="Available Version">42.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.UserActivityCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_activity_collection.htm "User activity collection.")