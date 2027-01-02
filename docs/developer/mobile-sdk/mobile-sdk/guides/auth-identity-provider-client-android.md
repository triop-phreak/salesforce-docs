---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f14db35000982f6678f8b8835f30d4619e93805e8721dcb3618815148cbd7eda
title: Configuring an Android App as an Identity Provider Client
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/auth-identity-provider-client-android.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/auth-identity-provider-client-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcfdaea79ab703ba1c101a58de9c10deae56d4f0a3316866c5de3ca23a4991bb
products:
  - Mobile App
---
# Configuring an Android App as an Identity Provider Client

**important:** The identity provider (IDP) login flow is deprecated in Mobile SDK 14.0.0 and planned for removal in Mobile SDK 15.0.0. Mobile SDK is moving to advanced (browser-based) authentication as its standard login mechanism. To stay compliant, move existing apps to [advanced authentication](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/auth-advanced-using.md), and don't configure an identity provider for new apps.

You can configure any app built on Mobile SDK 11.0 or later as an identity provider client, as long as it’s not the same app being used as an identity provider. You configure it to identify itself as an identity provider client, call a method to identify the IDP app, and Mobile SDK does the rest.

To let the client app know about the IDP app, define the IDP app package name in the `onCreate` method of its application subclass.

```java
class MyApplication : Application() {

 override fun onCreate() {
   super.onCreate()
   SalesforceSDKManager.initNative(applicationContext, MainActivity::class.java)
   SalesforceSDKManager.getInstance()
     .setIDPAppPackageName(
       "com.salesforce.samples.salesforceandroididptemplateapp" /* Package name of the IDP app */
     )
 }
  /* Code here not shown */
}

```

That’s all you need to do on the client app side. To enable logins across both the IDP and IDP client apps, make sure you’ve also configured the IDP app to know about the client app. Upon configuration of both apps:

- A **Login with IDP app** button appears on the login screen. When selected, this kicks off a client app-initiated login flow. The label for this button is managed by the resource string `sf__launch_idp`, which you can override within the app.
- The app now responds to IDP-initiated login requests.
