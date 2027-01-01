---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c794c66558a6f7b79e35f41f811a8bd34d6bce4298485338590e83c13adf237
title: Chatter Feed Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_feed_search_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_feed_search_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82701ecf5e4cd9d7bbf67862e09ca71d9481c93c2a059bf74a69e0bdfe8fab8f
description: Searches in Chatter feeds return the posts and comments that include your search terms. These results are the same whether your search is global or feed-level.
products:
  - Experiences
release: "264"
---
# Chatter Feed Search Results

Searches in Chatter feeds return the posts and comments that include your search terms. These results are the same whether your search is global or feed-level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Watch a Demo: [![Watch Video Demo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/play_btn.png) Search in Salesforce Classic](https://salesforce.vidyard.com/watch/L6lwYMJUyH1n8sKr7KQDaA)

Changes to record fields aren't included in search results. For example, imagine that you have enabled feed tracking on the Billing Address field for the Acme account. Then you modify the Acme billing address. Search results for Acme don't include _Acme — Suzanne Powell changed Billing Street to 10 Main Road._

You can perform many of the same actions in your feeds search results as you can in a feed.

- Sort your search results by posts only or by posts and comments.
- Comment on, like, share, bookmark, and delete posts.
- Add, edit, or delete topics on posts.
- Follow, share, download, preview, and upload new versions of files.
- View the detail pages for Chatter files, groups, topics, and people by clicking the respective name in the update.
- View a single feed update by clicking the timestamp below the update, for example, **Yesterday at 12:57 AM**.
- On the Chatter tab in Salesforce Classic, click **Add to Favorites** to save a Chatter feed search to your favorites.

In Salesforce Classic, to view search results for records, such as accounts, contacts, people, groups, topics, and files, click **Records** at the top left of the page. In Lightning Experience, you can focus in on one type of object by clicking that object name in the left column of search results. To view results for various objects, click **Top Results**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_tip.png)

Tip For a more focused search of the feeds in a specific group, profile, record, or other Chatter feed, use fedd search.

Salesforce supports hyperlinks and entity links, but only hyperlinks are searchable. An entity link is a user at-mention or a record slash-mention. An easy way to tell if a link is a hyperlink or entity link is to hover over the link in a post. If a hover card pops up with details about the user or record, then it’s an entity link. If there’s no hover card but instead a tooltip with the link url, then it’s a hyperlink.