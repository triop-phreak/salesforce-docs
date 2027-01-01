---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bca13b576814b0da0b2b55d4a41665dd2ebc643b0c77eb5fbc65455406fdf85d
title: Use Feed Filters in Case Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/case_interaction_feed_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.case_interaction_feed_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c77833626ba84c9c104d1c8eb212fc0feea0753fbe2f680ea68b2fc18355d056
description: Feed filters make it easy for support reps to see all updates of one type, such as all call logs or all email messages, when working with cases in Case Feed. By using filters, support reps can find the information they need more quickly, without having to browse through each case event.
products:
  - Service Cloud
release: "264"
---
# Use Feed Filters in Case Feed

Feed filters make it easy for support reps to see all updates of one type, such as all call logs or all email messages, when working with cases in Case Feed. By using filters, support reps can find the information they need more quickly, without having to browse through each case event.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

When [creating or editing feed layouts](https://help.salesforce.com/s/articleView?id=service.case_interaction_page_layouts.htm&release=264.0.0&type=5 "When service reps work with cases in Case Feed, they use the case page layout. To specify the fields, tools, and functionality that reps see when working with open cases, customize the feed view, detail view, and highlights panel in the case page."), administrators can specify which filters are available:

- Choosing only All Updates automatically shows all events on a case and hides the list of individual feed filters. Use this option if you want support reps to see the complete history of a case.
- Choosing only one type of feed filter automatically shows only case events of that type and hides the list of individual feed filters. For example, if you select only All Emails, the feed for each case shows the email messages related to the case but not case notes, portal replies, or other activities. This option is useful for support reps who provide support primarily by one channel—phone, email, or portal—and who need to see case events only for that channel.
- Choosing more than one type of feed filter shows a list of available filters in the left sidebar of the Case Feed page or above the feed in the center of the page, with the first filter selected by default. For example, if you make the All Emails, Status Changes, and Portal Answers filters available, the feed for each case shows, by default, the email messages related to the case; users can click the other filters to see other types of case events. Use this option if your support reps tend to provide support in one channel but also need to be able to see other types of case updates.

In addition, administrators can specify how and where the list of feed filters appears:

- As a fixed list in the left column.
- As a floating list in the left column. With this option, the feed filters list remains visible as users scroll down the page. This option can be useful with long feeds, as it lets support reps quickly filter case activities from anywhere on the page, without having to scroll to the top.
- As a dropdown list in the center column.
- As in-line links in the compact feed view. This option is available only for compact feed view.

#### See Also

- [Use Case Feed in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.case_interaction_overview.htm&release=264.0.0&type=5 "Case Feed streamlines the way you create, manage, and view cases. It includes case actions like creating case notes, logging calls, changing the case status, and communicating with customers in a Chatter feed. Case Feed displays important case events in chronological order, so it's easy to see the progress of each case.")