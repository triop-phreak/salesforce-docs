---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bc720948189bc275dcd56f1a421e7ebd609e263b058b879b65e6b374fdcef13
title: Push Notification Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 752cd303e5a9ea531cefe559586031f54daeaa2c1b16c19335c29b0afbfa7add
products:
  - Mobile App
---

# Push Notification Limits

Push notification limits apply to test push notifications as well as to production notifications.

An org can send up to 20,000 iOS and 10,000 Android push notifications per hour (for example, 4:00 to 4:59 UTC).Only _deliverable_ notifications count toward this limit. For example, a notification is sent to 1,000 employees in your company, but 100 employees haven’t installed the mobile app yet. Only the notifications sent to the 900 employees who have installed the mobile app count toward this limit.Each test push notification that is generated through the Test Push Notification page is limited to a single recipient. Test push notifications count toward an org’s hourly push notification limit.When an org's hourly push notification limit is met, any additional notifications are still created for in-app display and retrieval via REST API.

**note:** - For Flow Builder notification limits, see [https://help.salesforce.com/articleView?id=flow_ref_elements_actions_sendcustomnotification.htm](https://help.salesforce.com/articleView?id=flow_ref_elements_actions_sendcustomnotification.htm)
- The limits described here are for core Salesforce push notifications. They do not apply to Marketing Cloud MobilePush notifications. For further information on Marketing Cloud usage, see [developer.salesforce.com/docs/atlas.en-us.mc-sdks.meta/mc-sdks/mobile-push-sdk.htm](https://developer.salesforce.com/docs/atlas.en-us.noversion.mc-sdks.meta/mc-sdks/mobile-push-sdk.htm).
