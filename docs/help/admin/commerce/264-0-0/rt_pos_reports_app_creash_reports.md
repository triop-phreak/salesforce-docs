---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0c146609472c16328009dba6a89fb249e7ae102bb4637fbc2572ec99f3266e0
title: Analyze POS App Crashes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_reports_app_creash_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_app_creash_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3eedc24d4844ca318952f3c476f77f0c1033cb17bba9f585cd6205849c32807
description: Send Point of Sale (POS) app crash details to the systel to determine the root cause.
products:
  - Commerce
release: "264"
---
# Analyze POS App Crashes

Send Point of Sale (POS) app crash details to the systel to determine the root cause.

Prerequisites:

- Modern POS App build: 7.14.5 and later
- Platform Support: iOS/iPadOS >= 14.0
- Offline Support: yes

## Turn on Crash Report Configuration Settings in Point of Sale CMS

1. Go to **CMS > APPS > STORE > Modules > Analytics**.
2. Turn on **MetricKit Reporting**.
3. Select **Save** in the top right corner.

## Access Crash Insights in Point of Sale CMS

The CMS displays crashes experienced in the POS app for further understanding.

To view crashes in Point of Sale CMS:

1. Go to **CMS > Advanced > Associate Feedback**.
2. Select "**CLEAR**" and set your "**FROM**" date.
3. Under **"Error Type**" select **CRASH**.![Select a date from which to view crash reports in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_view_crash_from_date.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note

"**Crash**" error type is only available for internal users.

For more details, scroll to the end on the row and select "**View**".

![General Information about a POS app crash as seen in CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_crash_insights.png)