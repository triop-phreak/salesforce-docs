---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53f294157dcb69e4f94416bd52b03769c407826ce6f033bfd822e3d1a97935e8
title: Threaded Discussions in an Aura Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_chatter_threaded_discussions.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_chatter_threaded_discussions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56645bedb490dd554e6710b933a2a1f6c4a7bde2528763dd7707c2a5b32ae81f
description: When you talk to people, it’s rarely like a feed, where one person asks a question and everyone else answers. In real life, when one person asks a question, someone answers, and then there's a reply to that answer, and a reply to that reply. With threaded discussions, you can participate in this lively flow in your sites.
products:
  - Experiences
release: "264"
---
# Threaded Discussions in an Aura Site

When you talk to people, it’s rarely like a feed, where one person asks a question and everyone else answers. In real life, when one person asks a question, someone answers, and then there's a reply to that answer, and a reply to that reply. With threaded discussions, you can participate in this lively flow in your sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27167e83">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27167e83 ">To enable threaded discussions in a site:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27167e83 ">
                <p>Enable Chatter</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Create and Set Up Experiences</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27167e83 ">To delete a discussion thread in a community:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27167e83 ">
                <p>Modify All Data</p>
                <p>OR</p>
                <p>Moderate Site Feeds</p>
                <p>OR</p>
                <p>Salesforce
                  disabled block-delete at your org’s request</p>
                <p>AND</p>
                <p style="margin-bottom:0;">You’re the author of
                  the post, question, comment, or reply</p>
              </td>

            </tr>
          </tbody>
        </table>

![A threaded discussion](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/networks_thread.png)

A thread is any feed item that has one or more levels nested under it. For example, a question with an answer or a comment with a reply is a thread. When you enable threaded discussions in your site, all discussions convert to threaded discussions: Members can comment on a post, answer a question, and reply to those comments and answers. Discussions are indented up to three levels to clarify who is responding to what.

The notification emails you receive for threaded discussions link more deeply into the discussion. All notification links used to go to the top of the thread; now they land you on new thread content.

To prevent the loss of important content, in orgs created after Winter ’19 most site members are blocked from deleting discussion threads.

For orgs created after Winter ’19, blocking is the default behavior. Orgs that existed before Winter ’19 can call Salesforce Customer Support to enable blocking. When blocking is enabled, only feed moderators and users with the Modify All Data permission can delete threads.

We recommend blocking deletions because, when deletion isn’t blocked:

- A user who creates a feed item can delete any response nested under it.
- A user who deletes a feed item also deletes all responses nested under it.

If nothing is nested under a feed item, the author can always delete the item.

## Enable Threaded Discussions

Enable a preference in the Administration Workspace to change all site discussions to threaded discussions. Threaded discussions add the Reply feature to feeds. In addition to commenting on a post or poll or answering a question, you can reply to an answer or a comment. Threaded discussions are indented up to three levels to clarify who is replying to what.

Enable threaded discussions in your site in the Administration Workspace.

1. Open Experience Workspaces for your site, and click the Administration Workspace.
2. Go to the Preferences page, and select **Allow discussion threads**.
3. Click **Save**.
    
    All discussions in your site convert to threaded discussions: In addition to comments and answers, members can reply to comments and answers. Discussions are indented up to three levels to clarify who is responding to what.

## Delete a Discussion Thread

Deleting a discussion thread is the same as deleting any feed item with something nested under it. The thing to consider is whether deletion is blocked in your Experience Cloud site. To prevent loss of important content, orgs created after Winter ’19 block most site members from deleting feed items that have something nested under it. For example, when a question has an answer, deletion of the question is blocked.

1. Open the actions menu on a feed item.
2. Select **Delete**, and then confirm the deletion.
    
    When delete isn’t blocked, the feed item and everything nested under it are deleted. When delete is blocked, the item is deleted only under these conditions: The item has nothing nested under it and you are its author, or you have the right role or permission.