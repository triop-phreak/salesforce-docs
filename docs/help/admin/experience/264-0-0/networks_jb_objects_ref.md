---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ec9b2dc2174257d183b1ab6ca23001fb5640918e1ec0053b7cfb2ac2ba40e94
title: Experience Cloud Objects for Creating Member Journeys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_jb_objects_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_jb_objects_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 291ff03bb4b836e33f45dc400e20e9efb6845855e4586d9ec25c36ae2def6e03
description: Most, but not all, Experience Cloud objects can be used for creating journeys. This list includes the available objects along with a description, their eligibility status, API object, and use cases (as appropriate).
products:
  - Experiences
release: "264"
---
# Experience Cloud Objects for Creating Member Journeys

Most, but not all, Experience Cloud objects can be used for creating journeys. This list includes the available objects along with a description, their eligibility status, API object, and use cases (as appropriate).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

A quick note about object status:

- If you want to create an event-based journey, the object must be workflow-enabled.
- To create an audience-based journey, the object must be replicable.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Object</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Description</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Status</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>API</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Example Use Case</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Sites and Membership</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Network</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">A site and its settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Not Workflow-enabled</li>

                <li>Not Replicable</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_network.htm" target="_blank">Network</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">NetworkMember</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Individual user memberships</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Workflow-enabled </li>

                <li>Replicable</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkmember.htm" target="_blank">NetworkMember</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Triggers when a new member joins the community</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">NetworkMemberGroup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">List of profiles and permission sets added to a site (not related to Chatter
              groups)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Not Workflow-enabled</li>

                <li>Not Replicable</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkmembergroup.htm" target="_blank">NetworkMemberGroup</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Chatter Groups</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">CollaborationGroup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">A Chatter group</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Workflow-enabled</li>

                <li>Not Replicable</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_collaborationgroup.htm" target="_blank">CollaborationGroup</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">CollaborationGroupMember</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Member of a Chatter group</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Workflow-enabled </li>

                <li>Replicable</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_collaborationgroupmember.htm" target="_blank">CollaborationGroupMember</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Triggers when a user joins a Chatter Group in the Community</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">CollaborationGroupFeed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">A single item on a Chatter group feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Not Workflow-enabled</li>

                <li>Replicable</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_collaborationgroupfeed.htm" target="_blank">CollaborationGroupFeed</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Feeds</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">FeedItem</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Entry in the feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Workflow-enabled </li>

                <li>Replicable</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_feeditem.htm" target="_blank">FeedItem</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Triggers when a user asks a question or makes another type of feed post</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">FeedComment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Comment added to a feed by a user</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Not Workflow-enabled</li>

                <li>Replicable</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_feedcomment.htm" target="_blank">FeedComment</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Topics</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Topic</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">A topic</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Workflow-enabled </li>

                <li>Replicable</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_topic.htm" target="_blank">Topic</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">TopicAssignment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Relationship between a topic and an entity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Workflow-enabled </li>

                <li>Replicable</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_topicassignment.htm" target="_blank">TopicAssignment</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Triggers when a user posts a question on a specific topic, or adds a topic to any
              FeedItem</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">EntitySubscription</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Subscription for following a record or another user</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Not Workflow-enabled</li>

                <li>Replicable</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entitysubscription.htm" target="_blank">EntitySubscription</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Triggers when a user follows a topic, user, or record</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Cases</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Case</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Service case</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Workflow-enabled </li>

                <li>Replicable</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_case.htm" target="_blank">Case</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Triggers when a user opens or updates a case</td>

          </tr>
        </tbody>
      </table>