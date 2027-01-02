---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13201a97c986fe20b89643586e7ce36c503ec0f57d7c098d6651e193ec3b3669
title: Alert + Inbox Messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_inbox_messages/mc_engagement_inbox_messages_ios_alert_messages.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages_ios_alert_messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca37db15b52af01e7fdb495a565cc4d823f96019df38ce2f326fba0784eeaa72
products:
  - Marketing Cloud Engagement
---
# Alert + Inbox Messages

With the Alert + Inbox feature, users can tap an inbox push notification to go to the corresponding inbox message. The SDK adds the inbox data to the push notification payload. Because of Apple's payload size limits, the payload can't include every inbox field. Users still go to the message, and all fields become available when they return to the inbox.

Initially, these fields aren't available in the Alert + Inbox message:


**SDK v12**


- `sendDate`
- `startDate`
- `endDate`
- `subject`


**SDK v11 and earlier**


- `sendDateUtc`
- `startDateUtc`
- `endDateUtc`
- `subject`
- `statusDirty`



## Mark Inbox Read on Notification Clicked

To automatically mark an inbox message as read when a user taps an inbox push notification, use the `setMarkMessageReadOnInboxNotificationOpen` setting. In SDK version 12 and later, this setting is on `InboxFeatureConfigBuilder`, and it defaults to `true`. In SDK version 11 and earlier, it's on `PushConfigBuilder`.

## Refresh Inbox Messages When Application is in The Foreground

When your app receives an Alert + Inbox notification while it's in the foreground, call the `refreshMessages` method to fetch the latest inbox messages. This step makes sure that the UI contains the most recent content.

In SDK version 12 and later, call `refreshMessages` on `InboxFeature`. To protect the server, the SDK throttles refresh requests.

For an example, see the [iOS LearningApp](https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS/blob/spm/examples/LearningApp/LearningApp/InboxTableViewController.swift).

## Badge Count

In SDK version 12 and later, when an Alert + Inbox notification arrives and `setUnreadMessageBadgeEnabled` is `true`, the app icon badge count increases by two: one for the alert and one for the inbox message.
