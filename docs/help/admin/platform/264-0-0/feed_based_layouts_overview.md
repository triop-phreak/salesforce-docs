---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c546b631fb078c9c057775d238b42d9073fd1f841f0fb919ef487460fccb624
title: Feed-Based Layouts in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/feed_based_layouts_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.feed_based_layouts_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f248769653d4a99e99df12807fe40bc63621452004263d72284e0b7dd457ade
description: "Feed-based page layouts make it easier to work with records by providing two separate views: one for the record’s feed, and one for its details, including related lists."
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Feed-Based Layouts in Salesforce Classic

Feed-based page layouts make it easier to work with records by providing two separate views: one for the record’s feed, and one for its details, including related lists.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Feed-based layouts offer a more streamlined way of working with records, and don’t require users to scroll through information they’re not interested in to find what they’re looking for. Users can easily switch back and forth between the feed view, which includes the publisher and important events on the record, shown in chronological order, and the details view, which shows in-depth information about the record, including related lists.

Unlike standard page layouts, which include all of a record’s information—the feed, details, and related lists—on one page, feed-based layouts let you switch between the feed view and the details view so you can focus on the type of information you need at any given moment. For example, to see comments others have made about a record or to create a record that’s related to it, you’d use the feed view. To delve into the record’s related lists, attachments, and other in-depth information, you’d use the details view.

Feed-based layouts are available on account, asset, case, contact, lead, opportunity, custom, and external objects. To create feed-based layouts for cases, use Case Feed.

![feed-based layout overview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/feed_based_layout_overview_with_callouts.png)

The feed view in these layouts includes:

- Tabs or, if you’re working in the Salesforce console, toggle buttons (![feed and detail view toggle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/feed_based_layout_toggle.png)) to switch between the feed view and the detail view. (1)
- The publisher, which might include actions that let you do things like create related records or log calls, depending on how your administrator has set up your organization. (2)
- The record feed, which shows activity on the record, such as comments others have made about it. (3)
- Any custom buttons and links your administrator has added. (4)
- A follow button or following indicator and a list of people who follow the record. (5)
    
    Depending on how your administrator has set up the page, these might appear on the left side or on the right side.
- Feed filters, which let you choose which information from the feed you see. (6)
    
    Depending on how your administrator has set up the page, the filters might appear on the left side of the page, in the center, or on the right.

Detail views show in-depth information about the record, including related lists.

![feed-based layout details view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/feed_based_layout_detail_view.png)

- **[Create Feed-Based Page Layouts in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.create_feed_based_layouts.htm&release=264.0.0&type=5)**  
    Make it easier for your users to work with account, contact, lead, opportunity, custom, and external object records by creating feed-based layouts. These layouts include two separate views: one for the record’s feed and one for its details.