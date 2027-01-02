---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 981a0e4bffbcc4ee719128441b511d7356e52d8217fd7207a68e46c0930c4f3c
title: Apex Limits Functions for Push Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-apex-limits-functions.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-apex-limits-functions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22759a0bc268bd2674fcf225dd47f685795496c42f61b505c2ab8f8c43d3bb7a
products:
  - Mobile App
---

# Apex Limits Functions for Push Notifications

Use the Apex limits functions for push notifications to get usage information.

## System.Limits Class

**`getLimitMobilePushApexCalls()`:** Returns the total number of Apex calls that are allowed per transaction for mobile push notifications.

**`getMobilePushApexCalls()`:** Returns the number of Apex calls that have been used by mobile push notifications during the current metering interval.
