---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7585158285a5fbd9c0d654ecbcdc5b85187760c24521be84a292644f608e35f5
title: Track Inbox Message Opens
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_analytics/mc_engagement_analytics_ios_opens_track.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_ios_opens_track.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a773ad22b1240a0a1c8473e9e170425f4504a26c2018c9cef93e1f3e97fc5891
products:
  - Marketing Cloud Engagement
---
# Track Inbox Message Opens

To track when users open inbox messages and send the analytics to Marketing Cloud Engagement, call the open-tracking method for your SDK version. The SDK automatically provides analytics for message downloads.

- In version 12 and later, call `trackMessageOpenEvent` on `InboxFeature` with an `InboxMessage` object.
- In version 11 and earlier, call `trackMessageOpened` with an inbox message dictionary.

To upgrade an app to version 12, see [Upgrade iOS to SDK Version 12](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_upgrade/mc_engagement_upgrade_ios_v12.md).

These examples show how to track inbox opens in a table view.


**SDK v12**


For SDK version 12 and later, use this example. `trackMessageOpenEvent` doesn't mark the message as read. To mark it as read, also call `markMessageRead(message:)`.

```swift
func tableView(_ tableView: UITableView, didSelectRowAt indexPath: IndexPath) {
  let inboxMessage = dataSourceArray[indexPath.row]
  InboxFeature.requestSdk { inbox in
    inbox?.trackMessageOpenEvent(inboxMessage)
  }
  // Your selection handling
}
```


**SDK v10 and v11**


For SDK version 10 or 11, use this example.

```swift
func tableView(_ tableView: UITableView, didSelectRowAt indexPath: IndexPath) {
  let inboxMessage = dataSourceArray[indexPath.row]
  MarketingCloudSdk.requestSdk { mc in
    mc?.trackMessageOpened(inboxMessage)
  }
  // Your selection handling
}
```


**SDK v8**


For SDK version 8, use this example.

```swift
func tableView(_ tableView: UITableView, didSelectRowAt indexPath: IndexPath) {
    let inboxMessage = dataSourceArray[indexPath.row]
    SFMCSdk.requestPushSdk { mp in
        mp.trackMessageOpened(inboxMessage)
    }
    // ... your selection handling
}
```


**SDK v7**


For SDK version 7, use this example.

```swift
func tableView(_ tableView: UITableView, didSelectRowAt indexPath: IndexPath) {
    let inboxMessage = dataSourceArray[indexPath.row]
    MarketingCloudSDK.sharedInstance().sfmc_trackMessageOpened(inboxMessage)
    // ... your selection handling
}
```


