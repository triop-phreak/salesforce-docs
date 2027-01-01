---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9ce12f58a99d8642be0df44c58b39782c4c41db73c13390fe7cd9d297d12e92
title: Move Feed Items from One Public Group Feed to Another
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_chatter_movefeeditem.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_chatter_movefeeditem.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b700aae6b5e8b3e3f5e2e7f42c3d962b84cae9872fa5822db47c7a12f725b8c
description: In Aura, the Move option on feed item dropdown menus offers a way to relocate feed items from one public group feed to another. Use Move to improve an item’s visibility or to place it in a more relevant context. For example, if a user posts a Sales poll in a Marketing feed by mistake, the poll can easily be moved to the right location. System Administrators, Community Managers, and Chatter Moderators can move posts, polls, and questions.
products:
  - Experiences
release: "264"
---
# Move Feed Items from One Public Group Feed to Another

In Aura, the **Move** option on feed item dropdown menus offers a way to relocate feed items from one public group feed to another. Use Move to improve an item’s visibility or to place it in a more relevant context. For example, if a user posts a Sales poll in a Marketing feed by mistake, the poll can easily be moved to the right location. System Administrators, Community Managers, and Chatter Moderators can move posts, polls, and questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d84340e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84340e82 ">To move feed items from one public group feed to another</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84340e82 ">
              <ul>
                <li>Is a System Administrator OR has the permission</li>

                <li>Moderate Experience Cloud Site Feeds</li>

                <li>AND is a member of the Experience Cloud site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note You can’t move feed items into or out of public, broadcast-only groups.

When you move an item:

- Mentions are preserved.
- Announcements become announcements in the target group.
- Things that are included in or attached to the feed item stay included or attached.
    
    For example, moved items bring their answers, comments, replies, topics, bookmarks, attachments, and other related entities with them. If an answer is marked as best, that status is preserved.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note To move a post that’s pinned, unpin it first.

1. Open the dropdown menu on the feed item to be moved, and select **Move**.
2. In the Move Feed Item to Another Public Group dialog, search for the group to move the item to.
3. In the search results, select the target group, and then click **Move**.

The item, along with all of its related entities, is removed from the first public group and placed in the second.

Users receive notifications about the moved feed item according to their preferences. So, assuming people have opted in to the related notification setting:

- People who follow the target group are notified.
- When the person who moved the feed item is also a follower of the target group, they’re notified.
- People who are mentioned in the moved feed item are notified about the mention.
- The moved item’s author is not notified. The author isn’t notified because, no matter their notification settings, a feed item’s author isn’t notified about their post actions.

#### See Also

- [Experience Cloud Site Moderation Strategies and Tools](https://help.salesforce.com/s/articleView?id=experience.networks_moderation_overview.htm&release=264.0.0&type=5 "Moderation allows you to empower members of your Experience Cloud site to monitor content and ensure that it’s appropriate and relevant. Set up rules to automate moderation and do the heavy lifting for you.")