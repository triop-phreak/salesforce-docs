---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3a987f10c6fb4af2f177a7d0825225f669f79b321c3d03d5f0c329def2f6ef2
title: Get Analytics Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/notifications/analytics-api-notification-example-get-notifications.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-notification-example-get-notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f48c6e2fff99de99cc3b7638d7cba4b71be662619636ef49587be2ea6c9771cc
products:
  - CRM Analytics
---

# Get Analytics Notifications

Return a list of analytics notifications using a GET request.

Use a GET request on the [Analytics Notification List](https://developer.salesforce.com/docs/analytics/reference/notifications/analytics-api-notifications-reference-list.md) resource to return a list of analytics notifications.

## Example Usage

`/services/data/v38.0/analytics/notifications?source=lightningReportSubscribe`

|Parameter|Description|
|---------|-----------|
|`source`|Required for `GET` calls. Specifies what type of analytics notification to return. Valid values are:<ul><li>`lightningDashboardSubscribe` — dashboard subscriptions</li><li>`lightningReportSubscribe` — report subscriptions</li><li>`waveNotification` — Analytics notifications</li></ul>|
|`ownerId`|Optional for `GET` calls. Allows users with Manage Analytics Notifications permission to get notifications for another user with the specified `ownerId`.|
|`recordId`|Optional. Return notifications for a single record. Valid values are:<ul><li>`reportId`— Unique report ID</li><li>`lensId`— Unique Analytics lens ID</li></ul>|

## Example Response Body

```nolang
[ {
  "active" : true,
  "createdDate" : "2016-08-08T04:14:12Z",
  "deactivateOnTrigger" : false,
  "id" : "0AuR00000004CYpKAM",
  "lastModifiedDate" : "2016-08-08T04:14:12Z",
  "name" : "Notification1",
  "recordId" : "00OR0000000P7EgMAK",
  "schedule" : {
    "details" : {
      "time" : 3
    },
    "frequency" : "daily"
  },
  "source" : "lightningReportSubscribe",
  "thresholds" : [ {
    "actions" : [ {
      "configuration" : {
        "recipients" : [ ]
      },
      "type" : "sendEmail"
    } ],
    "conditions" : null,
    "type" : "always"
  } ]
}, {
  "active" : true,
  "createdDate" : "2016-08-10T22:22:17Z",
  "deactivateOnTrigger" : false,
  "id" : "0AuR000000000KSKAY",
  "lastModifiedDate" : "2016-08-11T23:16:01Z",
  "name" : "Notification2",
  "recordId" : "00OR0000000PCHYMA4",
  "schedule" : {
    "details" : {
      "daysOfMonth" : [ 1, 2, 4 ],
      "time" : 22
    },
    "frequency" : "monthly",
    "frequencyType" : "specific"
  },
  "source" : "lightningReportSubscribe",
  "thresholds" : [ {
    "actions" : [ {
      "configuration" : {
        "recipients" : [ ]
      },
      "type" : "sendEmail"
    } ],
    "conditions" : null,
    "type" : "always"
  } ]
}, {
  "active" : true,
  "createdDate" : "2016-08-12T04:01:50Z",
  "deactivateOnTrigger" : false,
  "id" : "0AuR000000000KcKAI",
  "lastModifiedDate" : "2016-08-12T04:16:34Z",
  "name" : "Notification3",
  "recordId" : "00OR0000000PBXEMA4",
  "schedule" : {
    "details" : {
      "dayInWeek" : "mon",
      "time" : 22,
      "weekInMonth" : "third"
    },
    "frequency" : "monthly",
    "frequencyType" : "relative"
  },
  "source" : "lightningReportSubscribe",
  "thresholds" : [ {
    "actions" : [ {
      "configuration" : {
        "recipients" : [ ]
      },
      "type" : "sendEmail"
    } ],
    "conditions" : null,
    "type" : "always"
  } ]
} ]
```

