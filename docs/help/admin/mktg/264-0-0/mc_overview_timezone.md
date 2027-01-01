---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86aa5ed0ae5fbb647188defca9ecdaec36daed14bebc3012de06f42c0f6fba2e
title: Time Zone User Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_timezone.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_timezone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d239b69c67e9869556f834bab1527867e0d6b86a6dab88c8b76cdcac21d3e27c
description: Set your time zone and culture code preferences in Setup for Marketing Cloud Engagement. View time-related data in your time zone and culture rather than the default Central Standard Time zone and en-US.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Time Zone User Preferences

Set your time zone and culture code preferences in Setup for Marketing Cloud Engagement. View time-related data in your time zone and culture rather than the default Central Standard Time zone and en-US.

Set your time zone and culture code preferences in your user record under Users in Setup. After editing the default, you can no longer schedule email sends around Central Standard Time, but rather in your own local time. Change these settings at the user or account levels.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Time zone and culture code settings at the user level take priority over account settings. Times shown in journey and triggered send tracking information remains in Central Standard Time regardless of this setting.

- **[Server Time Zone Changes](https://help.salesforce.com/s/articleView?id=mktg.mc_server_timezone_changes.htm&release=264.0.0&type=5)**  
    Marketing Cloud Engagement servers use the Central Standard Time zone (CST), but don’t observe Daylight Savings Time (DST).