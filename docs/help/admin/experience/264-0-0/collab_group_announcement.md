---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f88466c068798e36f402c92b952d12b7cd4481f99f4360600c01c1e17c905d7
title: Post an Announcement to a Chatter Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_group_announcement.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_group_announcement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 598a986c079fb2319f46ed5ef5921a8a514bf0e368e6438b3b065ff6a9d8418b
description: Post group announcements to highlight important messages on the group page.
products:
  - Experiences
release: "264"
---
# Post an Announcement to a Chatter Group

Post group announcements to highlight important messages on the group page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note By default, groups use the global publisher layout. If the Announcement action doesn’t appear in groups, ask your administrator to override the global publisher layout. Then have them add the Announcement action to a custom group publisher layout.

Only group owners, group managers, and users with the “Modify All Data” permission can post and delete group announcements.

1. On the group page, click **Announcement** in the publisher.
2. Enter your announcement. The character limit is 5,000, and you can include links or mention users and groups. Because of space constraints, approximately 137 characters of the announcement appears on the group page. Users can click **More** to see the rest of the message.
3. Specify an expiration date for the announcement.
4. Click **Share**.

A group announcement appears until 11:59 p.m. on the selected expiration date, unless a new group announcement replaces it. In the group feed, users can discuss, like, and post comments on announcements. When you post an announcement, group members receive an email notification, just like they do for other posts, depending on their notification settings.

Deleting the feed post deletes the announcement. From Salesforce Classic, you can remove the announcement from the group page without deleting the feed post. Click ![Feed drop-down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatter_feed_dropdown_arrow.png) in the top corner of the announcement, and then select the option to dismiss the banner.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note Rich text is not currently supported in Chatter Announcements. Even if the user edits the related feed post to add rich text, the new edits aren’t applied to the announcement card.

**Send Email Notifications for Announcements**

For group announcements, group owners and managers can send email notifications to all group members, despite the members’ notification settings. Previously, only group members who opted to be notified for each post in the group were notified. Group owners and managers require the “Send announcement emails” permission to use the send email feature. To notify all group members, select **Email all group members** next to the announcement expiration date.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note The **Email all group members** feature is available only to groups with fewer than 10,000 members.