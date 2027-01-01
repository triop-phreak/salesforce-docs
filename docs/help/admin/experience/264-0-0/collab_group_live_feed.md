---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3316eebecb845119a4445452786d4560d29dc793134731727047b6a1e469c59c
title: Live Chatter Feeds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_group_live_feed.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_group_live_feed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e0830f45c35987669051f1384a1afedfd8907184c1b4d0e0cbcaa91d8d36cf2
description: When you’re in a group in Lightning Experience, the Chatter feed is live. Live feeds offer posts and comments right as they’re posted, without requiring a page refresh.
products:
  - Experiences
release: "264"
---
# Live Chatter Feeds

When you’re in a group in Lightning Experience, the Chatter feed is live. Live feeds offer posts and comments right as they’re posted, without requiring a page refresh.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

In a live feed, new posts trigger a message that appears briefly at the top of the feed (1).

![New post message in a live group feed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/lex_chatter_live_feed_pill.png)

Live comments appear in all feeds in Lightning Experience and not just group feeds. While people are entering comments, an animation shows activity on the post (2). And when a live comment is first posted, it briefly flashes yellow.

![Live comment indicator](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/206_collab_typing_indicator.png)

There are a few differences between live and non-live, or served, feeds:

- Live feeds show content that’s posted by users—that is, by human beings. They don’t show system-generated posts, like feed tracked changes (FTCs) and custom event posts. To see these posts, refresh the feed.
- Live feeds show content that is posted directly to the group feed. They don’t show posts that were mentioned into the group nor edits made to existing posts. To see these posts, refresh the feed.
- A live feed is as good as its network connection. It’s possible that some posts aren’t served live nor appear in the exact order that they were posted. Consider refreshing the feed from time-to-time.

If you go idle for a while or navigate away from a live feed, refresh the page to make it live.

For developers, live updates are not transactional. The server and the browser are a distributed system, and there is no transaction coordination between them. The served feed is a snapshot of the state of the feed in time. The live feed is a series of incremental updates to the current page, which are best efforts. They're not intended to be equivalent to the snapshot that the next served page delivers. Live feeds are optimized for human consumption. We don't recommend writing code that consumes them that depends on the delivery of specific entities or the format of the pushed (live) data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note The number of participants that are supported in a live feed depends on your orgʼs subscription limits. If you're not getting a live group feed or live comments, refresh the page or click in a comments field. If the feed still isn't live, it’s likely that your org has hit its limit. You can still get updates the old-fashioned way by refreshing the page.