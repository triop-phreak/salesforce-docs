---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc9970c4c20470f8a1a57d7ce608e055e211c7d46a49e868048fc9051c5318e4
title: Feed Tracked Change Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_feed_clumping.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_feed_clumping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcfe1eb89cef12078009928f9d2a7dd29f73478b677f14264beacd9301eded01
description: We save you time and space in your feeds by bundling multiple feed tracked change updates into a quick-reference list. Bundles are collections of feed tracked change items that you see in feeds. You can see bundles in your browser. In Salesforce for Android and Salesforce for iOS, bundles appear only in record feeds.
products:
  - Experiences
release: "264"
---
# Feed Tracked Change Bundles

We save you time and space in your feeds by bundling multiple feed tracked change updates into a quick-reference list. Bundles are collections of feed tracked change items that you see in feeds. You can see bundles in your browser. In Salesforce for Android and Salesforce for iOS, bundles appear only in record feeds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Bundled feed tracked changes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/collab_feed_clump.png)

Feed tracked changes (FTCs) are bundled when at least three FTCs with the same parent ID are formed within a specified time. The default time is 1,440 minutes. New FTCs are added to the same bundle, as long as the interval of the bundle is within a specified time. The interval measurement comes from comparing the created date of the oldest FTC to the newest. The default interval is 10,080 minutes. If you want to change the default time or interval, contact Salesforce Customer Support.

When someone comments on a bundled FTC, it’s removed from the bundle and placed on its own in the feed. FTCs without comments or likes are deleted and removed from the bundle after 45 days. If the number of FTCs in an existing bundle drops to two, the bundle’s nonetheless preserved. If the number of FTCs in a bundle drops to one, the bundle’s deleted, and the single FTC appears on its own in the feed.

Tracked feed updates that are older than 45 days and have no likes or comments are deleted automatically. The tracked feed updates no longer appear in the feed. However, if auditing is enabled for a tracked field, the tracking field audit history is still available.