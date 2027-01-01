---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d54209e59ef2eb213197d5140dd887ed6d7ed05fe32d20ed0637939f7e02abb3
title: Resolve Date Conflicts When Creating Timesheets Across a Date Range
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_aslm_tmsht_timesheets_resolve_date_conflicts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aslm_tmsht_timesheets_resolve_date_conflicts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 222c6c1d98663d3da1e9627ee665e305a86b731f41326e1f75b169abf16637ce
description: When you create timesheets for a date range and some dates already have a timesheet, exclude just the conflicting dates and create the timesheet with the remaining dates. Lists the exact conflicting dates, and reverts the exclusion if you change your mind. Previously, a date conflict blocked timesheet creation until you manually adjusted the range.
products:
  - Cross Cloud
release: "264"
---
# Resolve Date Conflicts When Creating Timesheets Across a Date Range

When you create timesheets for a date range and some dates already have a timesheet, exclude just the conflicting dates and create the timesheet with the remaining dates. Lists the exact conflicting dates, and reverts the exclusion if you change your mind. Previously, a date conflict blocked timesheet creation until you manually adjusted the range.

**Where:** This feature is available in Lightning Experience in Enterprise, Performance, and Unlimited editions with ASLM and Field Service Plus for Energy & Utilities.

#### See Also

- [Salesforce Help: _Manage Timesheets_](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_manage_timesheets.htm&language=en_US)
- [Salesforce Help: _Use Timesheets_](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_use_timesheets.htm&language=en_US)