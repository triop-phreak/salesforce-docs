---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 285f21dbadccc4ea3384f840c9b6b3543652b26afa593cc2afc4c535ca86cd7c
title: Messages with an OpenDirect URL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_ios_opendirect_urls_handle.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_opendirect_urls_handle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51a3cc83d2cb0164b23c62ff018a55ff653738406548186427f7bfa91a223ae8
products:
  - Marketing Cloud Engagement
---
# Messages with an OpenDirect URL

Use OpenDirect to direct users to specific content when they tap a push notification. OpenDirect messages include a URL in the push payload that points to a web page, a deep link within your app, or any custom URL scheme your app handles. This feature lets marketers create notifications that take users directly to relevant content, such as product pages, promotional offers, article details, or specific app screens.

When a user taps an OpenDirect notification, the SDK passes the URL to your application through the URL handling delegate. Your app then decides how to handle the URL. The can open the link in a browser, display the URL in an in-app browser using `SFSafariViewController`, navigate to a specific screen, or trigger custom logic based on URL parameters.

A marketing admin enables OpenDirect on the MobilePush Administration page in Marketing Cloud Engagement Setup.

![The MobilePush Administration page in Marketing Cloud Engagement, showing the Open Direct option enabled.](https://developer.salesforce.com/media/push-messaging/open-direct-marketer-enable.png)
