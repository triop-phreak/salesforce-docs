---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57da0680c6e84cf8eca5c3a6cb316e69d0a41913bc38ea7e80e36c5c685bcdec
title: Configure a Connected App or External Client App for APNS (iOS)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/push-ios-conn-app.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/push-ios-conn-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bc206e684cb89194650cd6fd44fb06bef8dcc21d4c0586acfb65c7e7e6a9c98
products:
  - Mobile App
---
# Configure a Connected App or External Client App for APNS (iOS)

**note:** Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm) instead. If you must continue creating connected apps, contact Salesforce Support. See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1) for more details.

For iOS versions of your mobile app, you can use tokens, push certificates, or both. If a token is provided, Salesforce always uses the token.

1.  Create your [mobile external client app or connected app](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/eca-create.html).

2.  For App Platform, select **iOS**.

3.  Select **Push Messaging Enabled**.

4.  For Platform, select **Apple**.

5.  Optionally provide an Application Bundle ID to avoid problems with your push notification settings.

6.  Select the environment to enable push notifications for.

7.  Upload the Signing Key from your Apple developer account.

8.  Enter the Key Identifier from your Apple developer account.

9.  Enter the Team Identifier from your Apple developer account.


To configure your Salesforce external client app to support push notifications, see [Configure the External App's Push Notification Settings and Policies for iOS](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_push_notifications_ios.htm&type=5).
