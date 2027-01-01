---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3e34d2cc0cc1bebb38b200ef9eb9d716c688a8d30692f1c9adaa732f9b6f134
title: "@Mention People and Groups in Chatter Posts and Comments"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_add_mentioning_people.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_add_mentioning_people.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cf71043adeeda6a89c4707d2311017a785d9313fc20363a85e2cb0d850ecdf9
description: "@Mention a person or a group to call their attention to something you want them to see."
products:
  - Experiences
release: "264"
---
# @Mention People and Groups in Chatter Posts and Comments

@Mention a person or a group to call their attention to something you want them to see.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

1. When you write a post, enter @ followed by the first few letters of the person or group name.
2. Select the person or group from the list of matches.
    
    The list includes all matches for
    
    - People, typically users you interact with the most
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)
        
        Note When you mention people, the users you interact with most normally show at the top of the list. Certain sharing permissions can change the list order. If the Default Internal Access permission for the User object is set to Private, user suggestions are displayed in alphabetical order and the most interacted with users don’t show at the top.
    - Chatter Public groups
    - Chatter Private groups you’re a member of
    
    You can add up to 25 mentions to a single post or comment. You can’t mention archived groups, unlisted groups, customer groups, and private groups that you’re not a member of.
3. To post your update, click **Share**.

For the people that you mention,

- The person's name becomes a link to their profile.
- Your update appears on the mentioned person's profile, To Me, and What I Follow feeds.
- In Lightning Experience, an in-app notification is added to the mentioned person’s list of in-app notifications.
- For people who choose to receive emails when mentioned, Chatter sends an email notification.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)
    
    Note There’s an exception: if you @mention yourself, you don’t receive a notification.
- For the groups that you mention,
    - The group name becomes a link to the group page.
    - Your update appears on the group feed and each group member’s What I Follow feed.
    - Chatter sends email and in-app notifications to the group members who enabled the **Email on every post** preference for the group.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)
        
        Note On mobile devices, Chatter sends a push notification to group members who enabled **Someone @mentions your group** under their push notification settings.
    - If the mention is on a record feed, the record appears in the group records list.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_example.png)

Example

Your coworker Madison posts that she’s looking for information about an Acme product feature. You reply to Madison's post with the comment: “Talk to @Bob Smith, the Acme account manager. @Acme Products do you have any additional information for Madison about this feature?” Both Bob Smith (if he chose to receive emails when mentioned) and members of the Acme Products group get email and in-app notifications about your post. Mobile users who enabled **Someone @mentions your group** get a push notification. Madison can click **@Bob Smith** in the update to view Bob's profile, or click @Acme Products to see their group page. In addition to notifications, Bob sees the mention in his profile, To Me, and What I Follow feeds.

Chatter enforces security and sharing rules in Salesforce. Let’s say you post to a record or a private or unlisted group. In that post, you @mention someone who doesn't have access to that record or isn't a member of the group. In this case, the @mention appears as a gray link. The mentioned person can’t see your post and doesn’t get notified about the post. But the mention does become a link to the mentioned person’s profile page.

For example, Madison creates a private group for her project team and forgets to add her coworker Sandy Dunn to the group. When Madison posts an update to this group and @mentions Sandy Dunn, Sandy isn’t notified about the update. Sandy also can’t see the update because she's not a member of the private group. If Madison later adds Sandy to the group, Chatter doesn't notify Sandy about the previous mentions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note Report filters don't work on @mentions in SOQL queries or reports displaying FeedComments.

#### See Also

- [Share a Chatter Post](https://help.salesforce.com/s/articleView?id=experience.collab_feed_sharing_post.htm&release=264.0.0&type=5 "Sharing lets you quickly copy a public post to your profile or a group. This feature is available in Salesforce Classic and Lightning Experience.")
- [Share a Link to a Chatter Post](https://help.salesforce.com/s/articleView?id=experience.collab_feed_sharing_post_link.htm&release=264.0.0&type=5 "In Salesforce Classic, share a post with other Chatter users via email or instant message.")
- [View a Single Chatter Post](https://help.salesforce.com/s/articleView?id=experience.collab_feed_single_update.htm&release=264.0.0&type=5 "You can navigate to a detailed view of a Chatter post in a feed for a user, record, or group.")
- [Visibility of User and Group @Mentions in Chatter](https://help.salesforce.com/s/articleView?id=experience.collab_mention_visibility.htm&release=264.0.0&type=5 "When you @mention people or groups in a Chatter update, anyone who has access to the update can see the post and all comments.")