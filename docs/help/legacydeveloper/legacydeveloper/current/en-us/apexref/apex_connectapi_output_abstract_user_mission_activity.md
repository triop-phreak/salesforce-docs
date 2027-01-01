---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0c76ebe0ceab40bf04ed3662605a2a3fa5fee72a1ee85144cbca868416d40cca
title: ConnectApi.AbstractUserMissionActivity
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_abstract_user_mission_activity.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_user_mission_activity.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 445852ca6b3f99f72d2a0bbb5536faa88c52db21dd2dbdc6be057d0ece7bfebf
description: User activity associated with missions.
---
# ConnectApi.AbstractUserMissionActivity

User activity associated with missions.

This class is abstract.

Superclass of:

- [ConnectApi.UserMission](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_mission.htm "Mission details for a user.")
- [ConnectApi.UserMissionActivity](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_mission_activity.htm "User activity associated with missions.")

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d782498e63">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d782498e66">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d782498e69">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d782498e72">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d782498e63" data-title="Property Name"><samp class="codeph apex_code">activityCount</samp></td>

              <td class="entry" headers="d782498e66" data-title="Type">Integer</td>

              <td class="entry" headers="d782498e69" data-title="Description"><span class="ph" id="activityCount"><a name="activityCount"><!-- --></a>Number of mission activities of the specified type for
                  the user.</span></td>

              <td class="entry" headers="d782498e72" data-title="Available Version">45.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d782498e63" data-title="Property Name"><samp class="codeph apex_code">activityType</samp></td>

              <td class="entry" headers="d782498e66" data-title="Type">String</td>

              <td class="entry" headers="d782498e69" data-title="Description">Type of mission activity for a user.
                Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">FeedItemAnswerAQuestion</samp>—User answered a question.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">FeedItemLikeSomething</samp>—User liked a post or comment.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">FeedItemMarkAnswerAsBest</samp>—User marked an answer as the best answer.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">FeedItemPostQuestion</samp>—User posted a question.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">FeedItemReceiveAComment</samp>—User received a comment on a post.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">FeedItemReceiveALike</samp>—User received a like on a post or comment.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">FeedItemReceiveAnAnswer</samp>—User received an answer to a question.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">FeedItemWriteAComment</samp>—User commented on a post.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">FeedItemWriteAPost</samp>—User made a post.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">FeedItemYourAnswerMarkedBest</samp>—​User’s answer was marked as the best answer.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d782498e72" data-title="Available Version">45.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.UserMissionActivityCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_mission_activity_collection.htm "List of mission activities for a user.")