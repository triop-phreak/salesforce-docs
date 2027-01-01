---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e715d62fb07429a50325a1174db267fc1fd53fab681555d07f4c05fb8b6bf7c5
title: Filtering Visitors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_filters_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_filters_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 208b18dffa1b3538a24c13549f1f7cdbb5e9d0f548bb1f8703efd60b8d6b4794
description: Use filters to exclude some types of visits, clicks, or other actions from your campaign results and email notifications. A common use is to exclude your company’s IP address to avoid skewing your reporting.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Filtering Visitors

Use filters to exclude some types of visits, clicks, or other actions from your campaign results and email notifications. A common use is to exclude your company’s IP address to avoid skewing your reporting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

When you add a filter, everything associated with the following objects and activities is filtered.

- Visitors
- Visits
- Visitor activities
- Visitor page views
- Email clicks

Email opens and clicks the unsubscribe link in the body of emails are never filtered.

- **[Create a Visitor Filter](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_filters_create.htm&release=264.0.0&type=5)**  
    Admins can create a visitor filter based on an IP address or hostname.
- **[Remove a Visitor Filter](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_filter_remove_filter.htm&release=264.0.0&type=5)**  
    Admins can delete visitor filters. When you delete a visitor filter, the change takes effect immediately and you can't restore the filter.
- **[View Filtered Activities](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_filters_show_activities.htm&release=264.0.0&type=5)**  
    Admins can view filtered activities in Account Engagement.
- **[Considerations for Visitor Filters](https://help.salesforce.com/s/articleView?id=mktg.pardot_visitor_filter_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when using filters.