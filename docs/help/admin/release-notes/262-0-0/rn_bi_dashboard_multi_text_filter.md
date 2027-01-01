---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e97a204ab93ba5c4c43421f03016c369389bc42d86ffce1dc4fc9eae5b41fb96
title: Filter Dashboards with Multiple Text Values Simultaneously
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_bi_dashboard_multi_text_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_dashboard_multi_text_filter.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7238f62eb1e84646187c9d1bbe65ae5d8452d9b83c6dbe86cc509902fb4ab1c
description: Narrow your data to exactly what you need by entering multiple text values into dashboard filters, including global filters. Previously, filters supported only single text entries or broad matching. Now, you can enter comma-separated values to view specific groups of records, such as several SKU numbers or customer names, all at once.
products:
  - Cross Cloud
release: "262"
---
# Filter Dashboards with Multiple Text Values Simultaneously

Narrow your data to exactly what you need by entering multiple text values into dashboard filters, including global filters. Previously, filters supported only single text entries or broad matching. Now, you can enter comma-separated values to view specific groups of records, such as several SKU numbers or customer names, all at once.

**Where:** This change applies to CRM Analytics in Lightning Experience and Salesforce Classic in Developer Edition and Enterprise, Performance, and Unlimited editions.

**How:** Create or edit a filter. You can use these operators to filter multiple text values, Contains, Does Not Contain, Starts With, Does Not Start With, Ends With, Does Not End With.

Save and preview the dashboard. Enter multiple text values, separated by commas, into your dashboard and global filters. CRM Analytics automatically trims extra spaces but treats commas within a single name as a separator.

![Typing in multiple values in a filter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_bi_dashboard_multi_text_filter.png)

#### See Also

- [_Salesforce Help_: Filter Your Data](https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_filter.htm&language=en_US)