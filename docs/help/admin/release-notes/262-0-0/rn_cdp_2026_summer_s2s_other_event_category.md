---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3a632bff15813b293bfcbf1467d25bfc6de4ac7f98f024f1a1916d5905f5707
title: Send Events with the Other Category via the Server-to-Server API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_s2s_other_event_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_s2s_other_event_category.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08e01700e38038ff503796c11c158aa51ae236b7b7f3b1393e98ef0f12465b47
description: The Server-to-Server (S2S) API now supports the Other event category. Correctly classify events from sources such as Agentforce, IoT devices, retail POS systems, and business process workflows.
products:
  - Cross Cloud
release: "262"
---
# Send Events with the Other Category via the Server-to-Server API

The **Server-to-Server** (S2S) API now supports the `Other` event category. Correctly classify events from sources such as Agentforce, IoT devices, retail POS systems, and business process workflows.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions. This feature is also available in Government Cloud.

**When:** This feature is available starting in May 2026.

**How:** From **Data Cloud Setup**, select **Web and Mobile SDK**, and then create a **Server-to-Server** connection. Upload your JSON Event Type schema, and set the **Event Category** to `Other` for events that don't fit the `Profile` or `Engagement` categories.

#### See Also

- [_Salesforce Developer_: Schema Quick Guide](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-mobile-web-sdk-schema-quick-guide.html)