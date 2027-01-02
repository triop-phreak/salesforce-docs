---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfc9f62395599f0efdcb6ebdb5602a4fc7c3065cac6a2d79772d5bd06802a27e
title: Configure a Connected App or External Client App for FCM (Android)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/push-android-conn-app.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/push-android-conn-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af980459963ab823e4965fae96b1b29388c1df912245faa031a30ab55f2b7ea8
products:
  - Mobile App
---
# Configure a Connected App or External Client App for FCM (Android)

**note:** Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm) instead. If you must continue creating connected apps, contact Salesforce Support. See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1) for more details.

To configure your Salesforce external client app or connected app to support push notifications:

1.  Create your [mobile external client app or connected app](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/eca-create.html).

2.  For App Platform, select **Android**

3.  Select **Push Messaging Enabled**.

4.  For Platform, select **Android**.

5.  For API Key for Server Applications, enter the key that you obtained during developer registration with Google.


To configure your Salesforce external client app to support push notifications, see [Configure the External Client App’s Push Notification Settings and Policies for Android](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_push_notifications_android.htm&type=5).
