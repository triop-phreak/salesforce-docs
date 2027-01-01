---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cf7251fa8300533f1617eb94737030ebf0c234d22cac9cc706bd21e5250bf48
title: Mute a Chatter Post
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_feed_mute.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_feed_mute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8771dde249c6ce387b953681bb337621c60807b18b7bd27600d303a2b400b255
description: Mute a Chatter post to stop receiving notifications about it.
products:
  - Experiences
release: "264"
---
# Mute a Chatter Post

Mute a Chatter post to stop receiving notifications about it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

You can mute a feed post from the full feed on the Home and Chatter tabs. In a group, profile, or record feed, you can mute a post from its detail view. To navigate to a post’s detail view, click its date-and-time stamp.

![Date/time stamp on a post](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/collab_post_datetime.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note The Home tab is a feature in Salesforce Classic only.

If your admin enabled email replies, you can also mute posts by replying to notification emails with the single word mute.

To mute a post in a feed, select **Mute** from the post’s actions menu.

To mute a post from its detail view:

1. Go to detail view in the feed by clicking the post’s date-and-time stamp, or, in an email notification, by clicking the **View/Comment** button.
2. From the post’s actions menu, select **Mute**.

- In Salesforce Classic:
    - The post no longer appears in your feed on the Home and Chatter tabs.
    - You can use the Muted filter to view your muted posts.
- In Lightning Experience and in Experience Builder sites that are based on the Customer Service (Napili) template:
    - The post stays in place. If you’re in the What I Follow Feed, however, the muted item disappears from the feed—though it continues to appear in its source feed. If you plan to refer to that item again, copy its detail-view URL. Save the URL some place safe to ensure you can get back to the item later.
- In all of these environments:
    - You no longer get notifications for updates to that post.
    - If someone mentions you on a muted post, the post is automatically unmuted. It reappears in your feed and if you have email notifications enabled, you get a notification about the update.
    - If the post was originally posted to a group, profile, or record feed, it still appears on that feed. For example, someone posts to a group that you’re a member of. The post appears on the group feed and your news feed on the Home and Chatter tab. You can mute the post in your news feed, but the post remains visible in the group feed.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_example.png)

Example

Here’s how you mute a post from a post’s actions menu.

![Mute a Chatter post](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatter_feed_mute.png)

In Salesforce Classic, to view all posts you muted, select the Muted filter.

![Muted post filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatter_feed_mute_filter.png)

To see a muted post in Lightning Experience and in sites (Napili), go to the post’s original feed.