---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88011acf04dcafb563fa721e85b42654c11d6af26d12eb9364964c3deec2bc62
title: Filter Historical Report Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_historical_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_historical_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4b084dd9e8b7989b31e8615c4d1e6ab46b8d5d7bde52a1a0666990c2f1f8f31
description: When you filter on a historical field in a historical trending report, you specify a past date or date range in addition to an operator and value. Results are returned if the filter criteria are true during the historical date range.
products:
  - Cross Cloud
release: "264"
---
# Filter Historical Report Data

When you filter on a historical field in a historical trending report, you specify a past date or date range in addition to an operator and value. Results are returned if the filter criteria are true during the historical date range.

Example:

This report filter returns all records where 1 month ago the Close Date field had the value NEXT 30 DAYS.

![Settings for the historical Close Date filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/historical_tracking_filter_settings.png)

If Any Snapshot Date is selected for the historical date, then the filter returns results when the filter criteria are true for all of the snapshot dates that are specified on the Outline tab under Snapshot Dates.

Example:

A Historical Opps report has two snapshot dates specified: Yesterday and 1 Month Ago.

![Report snapshot settings for yesterday and 1 month ago](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/historical_tracking_filter_snapshot_dates.png)

For this report, the following report filter returns all records that had Probability greater than 80% in the Yesterday and 1 Month Ago snapshots.

![Settings for the historical Probability filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/historical_tracking_filter_settings_any.png)