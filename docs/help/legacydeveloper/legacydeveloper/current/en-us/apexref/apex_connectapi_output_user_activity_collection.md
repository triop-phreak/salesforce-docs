---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4c90301a4d3aa62a1e4dbe39eb12409ac21bf4c9b311ca6682723d28c465f6e5
title: ConnectApi.UserActivityCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_user_activity_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_activity_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c78209e4183a06c4da069d17400faf15f77a8ea5ecf1ce22e12cf32c403fb745
description: User activity collection.
---
# ConnectApi.UserActivityCollection

User activity collection.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1250040e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1250040e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1250040e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1250040e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1250040e27" data-title="Property Name"><samp class="codeph apex_code">activityType</samp></td>

              <td class="entry" headers="d1250040e29" data-title="Type">String</td>

              <td class="entry" headers="d1250040e31" data-title="Description">Type of user activity.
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

              <td class="entry" headers="d1250040e33" data-title="Available Version">42.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1250040e27" data-title="Property Name"><samp class="codeph apex_code">userActivities</samp></td>

              <td class="entry" headers="d1250040e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_user_activity_summary.htm#apex_connectapi_output_abstract_user_activity_summary" title="User activity summary."><samp class="codeph apex_code">ConnectApi.​UserActivity​Summary</samp></a>&gt;
              </td>

              <td class="entry" headers="d1250040e31" data-title="Description"><span class="ph" id="userActivities"><a name="userActivities"><!-- --></a>Collection of user activities.</span></td>

              <td class="entry" headers="d1250040e33" data-title="Available Version">42.0</td>

            </tr>

          </tbody>
        </table>

#### See Also

- [ConnectApi.UserActivitiesJob](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_activities_job.htm "User activities job.")