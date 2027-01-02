---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d644828e228d0c0f74d73162fe8bc0d86e6ee5513f863ee2c3ea3e31a7995ea9
title: Check Limits for Analytics Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/notifications/analytics-api-notification-example-get-notifications-limits.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-notification-example-get-notifications-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a8c2bd2da117db4755ded6b41829c72e18b376992c9e42191cbecfb16333835
products:
  - CRM Analytics
---

# Check Limits for Analytics Notifications

Check analytics notification limits using a GET request.

Use a GET request on the [Analytics Notification Limits](https://developer.salesforce.com/docs/analytics/reference/notifications/analytics-api-notifications-reference-notification-limits.md) resource to check limits for analytics notifications.

## Example Usage

`/services/data/v38.0/analytics/notifications/limits?source=waveNotification`

|Method|Description|
|------|-----------|
|`GET`|Check how many analytic notifications you have, and the maximum number you can have.|

## Example Response Body

```nolang
{
  "userLimit" : {
    "max" : 5,
    "remaining" : 2
  }
}
```

