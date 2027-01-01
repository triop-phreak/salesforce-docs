---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc77e5944f4588a273994d46f91f7191aec1149fe9519454845bf058f4034229
title: Close a Conversation, Poll, or Question in an Aura Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_chatter_close_thread.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_chatter_close_thread.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c60a5213c5aadf722265aa6a9f5cf4a2c1c615919339217161523bbd6114f40
description: The question is answered, the topic discussed, the poll decided. What do you do now? You end the conversation. Admins, moderators, and permitted members can close a question, poll, or post in an Aura site. And, if needed, they can reopen it. It’s a nice way to stop the churning on a settled matter.
products:
  - Experiences
release: "264"
---
# Close a Conversation, Poll, or Question in an Aura Site

The question is answered, the topic discussed, the poll decided. What do you do now? You end the conversation. Admins, moderators, and permitted members can close a question, poll, or post in an Aura site. And, if needed, they can reopen it. It’s a nice way to stop the churning on a settled matter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122465e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122465e79 ">To assign close conversation permission to a user in a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122465e79 ">
              <p>Enable Chatter</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Set Up Experiences</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122465e79 ">To close a conversation, in a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122465e79 ">Close Conversation Threads</td>

          </tr>
        </tbody>
      </table>

Closing conversations is available in group, topic, discussion, and user profile feeds in your Experience Builder sites. Admins and moderators can close posts, polls, and questions without any special configuration. Admins can assign the Close Conversation Threads permission to site members.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note When a conversation is exposed in your internal org, for example, through a cross-site stream, the conversation’s open or close status is respected.

After a thread is closed, some actions are available to all and some actions are available only to admins and authorized members. This table outlines who can do what after a feed item is closed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:34.843205574912886%">
          <col style="width:65.1567944250871%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d122465e135">Action</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d122465e138">Availability on a Closed Conversation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Add a comment</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">Blocked</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Answer a question</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">Blocked</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Vote on a poll</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">Blocked</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Edit a feed item or its comments or answers</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">Blocked to author; available to admins, moderators, and people with the Close
              Conversation Threads permission</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Edit a topic</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">Available</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Delete a feed item or its comments or answers</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">
              <p>Blocked to author; available to admins, moderators, and people with the Close
                Conversation Threads permission</p>
              <p style="margin-bottom:0;">If a user has the Close Conversation Threads
                permission, they can delete feed items whether the conversation is open or
                closed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Publish a pending review comment (site moderation)</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">Available to admins and moderators</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Like or unlike; upvote or downvote</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">Available</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Select or remove a best answer</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">Blocked to author; available to admins, moderators, and people with the Close
              Conversation Threads permission</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Company verify; remove verification</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">Available only to people with the Verify Answers to Chatter Questions
              permission</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Flag</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">Available</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Share</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">Available</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Bookmark</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">Available</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Mute and unmute</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">Available</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e135 ">Escalate to case</td>

            <td data-label="Availability on a Closed Conversation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d122465e138 ">Available only to people permitted to escalate a feed item to a case</td>

          </tr>
        </tbody>
      </table>

![The Close Question option on a feed item's overflow menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/close_thread.png)

1. Go to the feed item, for example, a question, poll, or post, and open its overflow menu.
2. To close a question, select **Close Question**; to close a post, **Close Post**; to close a poll **Close Poll**.
    
    The feed item is closed to most new actions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note When a feed item is closed, the overflow menu shows open options, for example, **Open Question**, **Open Post**, and **Open Poll**.