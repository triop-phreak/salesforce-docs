---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e36554efcea407c1b4b06d23a29d4386c87720481204bed5748af24a07952eb9
title: Track User Engagement with Time Tracking in the Data 360 Web SDK
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_web_sdk_time_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_web_sdk_time_tracking.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5735635a2bbc750a08abc4b799ba414b25dbe72b20be1bb324865fae052fe427
description: Automatically track user engagement metrics, including time on page and session duration, with the Time Tracking feature. Monitor user activity and send events when specific engagement thresholds are reached. Use these metrics to understand how users interact with your content.
products:
  - Cross Cloud
release: "262"
---
# Track User Engagement with Time Tracking in the Data 360 Web SDK

Automatically track user engagement metrics, including time on page and session duration, with the Time Tracking feature. Monitor user activity and send events when specific engagement thresholds are reached. Use these metrics to understand how users interact with your content.

**Where:** This change applies to the Web SDK. This feature is also available in Government Cloud.

**When:** This feature is available starting in May 2026.

**How:** To prevent accidental tracking in production, the Time Tracking feature is disabled by default. To turn on this feature, configure the service through the `dataCloud` option in `SalesforceInteractions.init()` and set `enabled` to `true`.

#### See Also

- [_Salesforce Interactions SDK_: Time Tracking](https://developer.salesforce.com/docs/data/salesforce-interactions-sdk/guide/c360a-api-time-tracking.html)
- [_Salesforce Interactions SDK_: Capture Web Interactions](https://developer.salesforce.com/docs/data/salesforce-interactions-sdk/guide/c360a-api-salesforce-interactions-web-sdk.html)