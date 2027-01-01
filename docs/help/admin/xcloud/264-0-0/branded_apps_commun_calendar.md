---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca03e46efc57d1f1ea6394914c7f185db0f1b5d79bfacd2f0809ed2905e7ca39
title: Access the Mobile Device Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_commun_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: feb90df422ea8d7a369cb8bfbcbef26a191282aa0a369be6e828a17660e292ea
description: Create a calendar import feature to manage events from one location, use preferred calendar apps, and save time from manually maintaining events or meetings in separate calendars.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Access the Mobile Device Calendar

Create a calendar import feature to manage events from one location, use preferred calendar apps, and save time from manually maintaining events or meetings in separate calendars.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note Using the CalendarService API to create contact-based features works only in the mobile app, and not on mobile or desktop web.

You can develop and implement a Lightning web component with a calendar import feature using the CalendarService API. A calendar import feature requires the use of the mobile device calendar. The user must grant your app access to the calendar.

1. Import CalendarService into your component definition.
2. Test to make sure CalendarService is available before you call calendar-related functions.
3. Use the `getCalendar()`

For complete details, see [Use Mobile Device Features in Mobile Apps](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_mobile_capabilities) in the Lightning Web Components Developer Guide.