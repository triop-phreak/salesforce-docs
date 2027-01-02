---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddae2afee3107f9d0b370bd3f1ba3ef06eaf8608854d502fa8a1d5f512d9dd22
title: Implement Inbox Messaging on iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_inbox_messages/mc_engagement_inbox_messages_ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages_ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a8a7ac411bcfd39eeadb1e399bd7389abcfb5a4da428654e203a36e9b79a3dc
products:
  - Marketing Cloud Engagement
---
# Implement Inbox Messaging on iOS

The SDK provides convenience methods for refreshing the inbox and managing messages, including retrieving, reading, and deleting them. Enable inbox messaging during SDK initialization to access message properties, manage Alert + Inbox notifications, and customize message handling for your app users.

The SDK supports three types of inbox messages:

- **Inbox 1.0** - The original inbox message format with CloudPage URLs
- **Inbox 2.0** - Enhanced inbox messages with additional fields like subtitles and messages, plus new call-to-action options including App URL, Web URL, and None (introduced in SDK version 9.0)
- **Copy Push Notification to Inbox** - Push notifications that also appear in the inbox

## Enable Inbox Messaging in SDK Version 12

In version 12 and later, inbox messaging is part of the `InboxFeatureSDK` module. Add the module to your app, configure it with `InboxFeatureConfigBuilder`, and pass the configuration to `setInboxFeature`.

```swift
import SFMCSDK
import MarketingCloudSDK
import InboxFeatureSDK

let inboxConfiguration = InboxFeatureConfigBuilder()
    .setMarkMessageReadOnInboxNotificationOpen(true)
    .setUnreadMessageBadgeEnabled(true)
    .build()

let config = ConfigBuilder()
    .setEngagement(config: engagementConfiguration)
    .setInboxFeature(config: inboxConfiguration)
    .build()

SFMCSdk.initializeSdk(config)
```

Call every inbox method inside `InboxFeature.requestSdk`. The callback receives `nil` until the Inbox feature module is operational.

```swift
InboxFeature.requestSdk { inbox in
    guard let inbox else { return }
    let messages = inbox.getAllMessages()
}
```

In version 12, the methods return `InboxMessage` objects instead of dictionaries, and `InboxResponseDelegate` replaces the inbox notifications. To turn inbox messaging on or off at run time, call `setInboxEnabled(_:)` on `InboxFeature`. To record that a user opened a message, call `trackMessageOpenEvent(_:)`.

For more information, see the [InboxFeature reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html). To upgrade an app to version 12, see [Upgrade iOS to SDK Version 12](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_upgrade/mc_engagement_upgrade_ios_v12.md).

## Enable Inbox Messaging in SDK Version 11 and Earlier

To enable these inbox features during SDK initialization, use the `setInboxEnabled` method of the [MarketingCloudSdkConfigBuilder](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/marketingcloudsdkconfigbuilder.html) class.

For SDK versions 8 and earlier, show Inbox Only messages sent from Marketing Cloud Engagement in your app by using the `UITableView` data source provided by the SDK in a `UIViewController`. The `UIViewController` serves as the inbox in your app to show these messages. The SDK automatically updates the `UITableView` data source with new messages after they're downloaded.

Manage row selection in your table view using the SDK's basic `UITableView` delegate. If your app requires custom behavior, implement your own `UITableView` delegate.

This example demonstrates a basic inbox implementation using the SDK as the data source and delegate.

### SDK Version 8

Use this code to implement a basic inbox in version 8 of the SDK for iOS.

```swift
var dataSource: InboxMessagesDataSource?
var delegate: InboxMessagesDelegate?

override func viewDidLoad() {
    super.viewDidLoad()

    dataSource = SFMCSdk.mp.inboxMessagesTableViewDataSourceFor(tableView: self.tableView)
    delegate = SFMCSdk.mp.inboxMessagesTableViewDelegateFor(tableView: self.tableView, dataSource: dataSource!)

    self.tableView.dataSource = dataSource
    self.tableView.delegate = delegate
    ...
}
```

### SDK Version 7

Use this code to implement a basic inbox in version 7 of the SDK for iOS.

```swift
var dataSource: MarketingCloudSDKInboxMessagesDataSource?
var delegate: MarketingCloudSDKInboxMessagesDelegate?

override func viewDidLoad() {
    super.viewDidLoad()

    dataSource = MarketingCloudSDK.sharedInstance().sfmc_inboxMessagesTableViewDataSource(for: self.tableView)
    delegate = MarketingCloudSDK.sharedInstance().sfmc_inboxMessagesTableViewDelegate(for: self.tableView, dataSource: dataSource!)

    self.tableView.dataSource = dataSource
    self.tableView.delegate = delegate
    ...
}
```

For greater control over the presentation and user experience of your inbox, implement your own data source and delegate using the methods provided by the SDK.

With Inbox 2.0 in SDK version 9 and later, the SDK no longer supports custom data sources and delegates for the inbox table view. These methods have been removed:

- `inboxMessagesTableViewDataSourceFor(tableView:)`
- `inboxMessagesTableViewDelegateFor(tableView:dataSource:)`

In SDK version 9 or later, use the SDK's convenience methods to retrieve and manage inbox messages directly. See [Public Properties](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages_ios_public_properties.md) for available methods.

For more information about inbox message management methods, see the [InboxMessages Method Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/marketingcloudsdk.html#inboxmessages).

## Public Properties

[Access inbox message properties](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages_ios_public_properties.md) using convenience methods that retrieve all messages, unread messages, read messages, or deleted messages. In version 12, each message is an `InboxMessage` object. In version 11 and earlier, each message is a dictionary. Each message contains properties like ID, subject, dates, custom data, and message type that your app can use.

## Alert + Inbox Messages

[Configure Alert + Inbox messages](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages_ios_alert_messages.md) to enable users to tap on an inbox push notification and get redirected to the corresponding inbox message. Configure automatic read marking when notifications are tapped, refresh inbox messages when your app is in the foreground, and learn how Alert + Inbox notifications affect the app icon badge in version 12.
