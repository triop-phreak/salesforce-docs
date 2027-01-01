---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edd18e9716230474461fc206d8d3b82333d30d5f17583f1b5998cea863494da9
title: Create a Dashboard for Distributed Marketing Engagement Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_create_engagement_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_create_engagement_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47f023aa6841935b3e1ce54c1e6cbf6986b7992c169f73229281c84fef3d404c
description: To enable reporting on individual email results (IERs) with Distributed Marketing (DM) activity log data, create a custom report type with IERs and DM Activity Logs.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Create a Dashboard for Distributed Marketing Engagement Tracking

To enable reporting on individual email results (IERs) with Distributed Marketing (DM) activity log data, create a custom report type with IERs and DM Activity Logs.

1. [Create a custom report type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&language=en_US) with DM Activity Logs as the primary object.
2. Add IERs as the secondary object.
3. You can also create custom report types that have Quick Send Messages with DM Activity Logs with IERs, or other related lookups to DM Activity Logs.