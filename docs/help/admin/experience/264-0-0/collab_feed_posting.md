---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9d141652ebf200e592c5257a3171a7ca86ecc97ba100e39d4b1cbf6d40055d8
title: Chatter Posting Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_feed_posting.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_feed_posting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77226c902055a66ed340d6740f5a5b0fa70b460a135e5310016d4df1d7a77ea2
description: Use the Chatter publisher to post, comment, ask questions, and create polls.
products:
  - Experiences
release: "264"
---
# Chatter Posting Overview

Use the Chatter publisher to post, comment, ask questions, and create polls.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

The publisher appears on your Home tab, Chatter tab, user profile page, and group and record detail pages. Use the publisher to write a post, comment on a post, attach a file or link to your post, add a poll, or ask a question. Posts and comments can be up to 10,000 characters long. Questions can be up to 255 characters, though question details can be much longer. Use the rich text editor to format your posts. Publisher actions include styling text and removing text styles, adding lists, adding inline images, hyperlinks, and emojis, @mentioning someone, and attaching a file.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note The Chatter Publisher in Salesforce Classic shares some features with Lightning Experience. But the publisher in Lightning Experience has more.

![Chatter publisher in Lightning Experience](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatterPublisher.png)

- Post tab (1)
- Poll tab (2)
- Question tab (3)
- Font styles, including remove styles action (4)
- List styles (5)
- Inline image (6)
- Inline Hyperlink (7)
    
    Hyperlinking inline images is not supported. Highlight link text before you click the hyperlink icon. If your hyperlink URL gets an error, check its syntax to ensure that:
    
    - The URL starts with https://.
    - The hostname and file name are correct.
    - The URL doesn't point to a localhost domain.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)
    
    Note In a Lightning console app, a link that you paste or add here can open differently than a link that appears in the same post if a `HYPERLINK()` formula produces it in the post text (for example, when automation builds the post body). See [HYPERLINK](https://help.salesforce.com/s/articleView?id=sf.customize_functions_hyperlink.htm&type=5&language=en_US) and [Tips for Working with Hyperlink Formula Fields](https://help.salesforce.com/s/articleView?id=platform.tips_for_using_hyperlink_formula_fields.htm&type=5&language=en_US).
- Emoji selector (8)
- @Mention action (9)
- Add file action (10)
- Link-to-record prompt (11)
    
    The link-to-record feature brings up records that you have recently viewed. If the record you want to link to isn’t on the selection list, visit the record and try again.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_tip.png)

Tip In Lightning Experience, you can use the keyboard to complete posts and comments. On Windows, enter content and press Ctrl+Enter. On macOS, press either Control+Enter or Command+Enter.

In questions, shortcut keys work with question details, but not on the question itself. So if you ask a question but don’t include details, the shortcuts don’t work. When you include details with the question, then shortcuts work.

By default, the publisher displays the Post, Poll, and Question actions. Your Salesforce administrator can change the order of the actions and add more actions. Therefore, the actions you see depend on how your administrator configured the publisher.

When you post to a feed, everyone with access to the feed can comment on, like, upvote (if enabled), or share the post. Other actions can appear on the actions menu.

![Chatter post](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatterPostOverview.png)

In Lightning Experience, comments are live and don’t require a page refresh to update.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note Live comments is a new feature with lots of potential for enhancement and a few known issues.

- When new comments are made on a feed post that you’re engaged in, you receive notifications only in Lightning Experience. Notifications appear when you’re actively typing comments or you’ve clicked in the comments box.
- The number of participants supported for live comments depends on your org’s subscription limits. If you’re not getting live comments, then click in a comment field. If comments still aren’t live, then it looks like your org has hit its limit! You can still get updates the old-fashioned way by refreshing the page.

Click **Edit** to modify your own posts and comments. If you’re a group owner or manager, then you can also edit other people’s posts on the group feed. Click **Delete** to remove your post from the feed. However, you can’t delete other people’s posts or posts about feed tracked changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note If the Edit option isn’t available on posts or comments, either your administrator disabled this feature for your organization or Accessibility Mode is enabled. Because Chatter doesn’t support Accessibility Mode, post and comment editing become unavailable when it’s on.

#### See Also

- [Chatter Post Visibility](https://help.salesforce.com/s/articleView?id=experience.collab_post_visibility.htm&release=264.0.0&type=5 "Learn where you can post in Chatter, who can see your posts, and whose posts you can see.")
- [Live Chatter Feeds](https://help.salesforce.com/s/articleView?id=experience.collab_group_live_feed.htm&release=264.0.0&type=5 "When you’re in a group in Lightning Experience, the Chatter feed is live. Live feeds offer posts and comments right as they’re posted, without requiring a page refresh.")
- [Live Chatter Comments](https://help.salesforce.com/s/articleView?id=experience.collab_live_comments.htm&release=264.0.0&type=5 "In Lightning Experience Chatter feeds, comments are live—they appear when they’re posted, without requiring a page refresh.")