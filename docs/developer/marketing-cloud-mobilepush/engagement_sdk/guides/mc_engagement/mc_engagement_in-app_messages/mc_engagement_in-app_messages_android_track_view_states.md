---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09f7a91264097c4999fb43e57a3776f7d1a658e0de6fddcb36223a84dd7507e0
title: Track Message View States
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_in-app_messages/mc_engagement_in-app_messages_android_track_view_states.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_android_track_view_states.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a3938574dfc11474257c21fac5b733d0dfdf32e71f8c3be5b6a858cbe13b3d8
products:
  - Marketing Cloud Engagement
---
# Track Message View States

Use the `didShowMessage` and `didCloseMessage` callback methods to help manage the view state of your app. In-app messages are shown in an activity controlled by the SDK within the activity stack for your app. Your app is required to respond to a view appearing or disappearing.

- [didShowMessage](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingfeaturemodule/com.salesforce.marketingcloud.inappmessagingfeature/-in-app-message-manager/-event-listener/did-show-message.html) is invoked when the in-app message is initially presented.

- [didCloseMessage](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingfeaturemodule/com.salesforce.marketingcloud.inappmessagingfeature/-in-app-message-manager/-event-listener/did-close-message.html) is invoked after the user closes the message and includes the close reason.

Implement these methods as part of your event listener. See [Listen for Events](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_android_events_listen.md).
