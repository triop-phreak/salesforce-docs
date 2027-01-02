---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6820d6d22f8ff6ab4488e654bad6a20c9559acbe7f96625fb1772d9dc962837f
title: Configuring Advanced Authentication in Android Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/auth-android-advanced.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/auth-android-advanced.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 462163cb6ea4cd564f3686bd9776494d751f59d553dfce38b0866c6e14c3310f
products:
  - Mobile App
---
# Configuring Advanced Authentication in Android Apps

In Salesforce orgs that use My Domain for advanced authentication, Mobile SDK requires a small amount of configuration in the client app. Android apps that use certificate-based authentication don’t require configuration within the Mobile SDK app.

## Android Implementation

For advanced authentication support in Android applications, Mobile SDK uses a Chrome custom tab. If Chrome isn’t available at runtime, Mobile SDK uses the default system browser. Browser-based authentication requires the following.

- A browser must be installed on the device.
- If you use MDM, the browser must be installed in the work partition.

Optionally, you can configure which browser the application selects by using this method.

```java
SalesforceSDKManager.getInstance().setCustomTabBrowser(browserPackage);
```

To see the currently selected custom tab browser, use this method.

```java
browserPackage = SalesforceSDKManager.getInstance().getCustomTabBrowser();
```

## Ephemeral Browser Sessions

Advanced authentication requests an ephemeral Chrome custom tab by default. `useEphemeralSessionForAdvancedAuth` defaults to `true`, so the browser doesn’t persist cookies or session state across logins. A browser that doesn’t support ephemeral browsing can use a regular custom tab instead, and Mobile SDK logs a warning in that case. The login options screen includes a toggle for this setting.

To keep a regular custom tab session, set the property to `false` before authentication starts.

```kotlin
SalesforceSDKManager.getInstance().useEphemeralSessionForAdvancedAuth = false
```

## Certificated-Based App Configuration

Certificate-based authentication relies on an MDM vendor. This vendor brokers identification services between Salesforce and the client mobile device. Certificate-based authentication doesn’t require configuration in Mobile SDK Android projects.

## Browser-Based App Configuration

1.  In Android Studio, open your app’s `AndroidManifest.xml` file.
2.  In the `LoginActivity` declaration, uncomment the following lines:

    ```xml
      <activity android:name="com.salesforce.androidsdk.ui.LoginActivity"
        android:theme="@style/SalesforceSDK"
        android:launchMode="singleTask">

        <!--
        <intent-filter>
            <data android:scheme="testsfdc"
                android:host="*"
                android:path="/mobilesdk/detect/oauth/done" />
            <action android:name="android.intent.action.VIEW" />
            <category android:name="android.intent.category.BROWSABLE" />
            <category android:name="android.intent.category.DEFAULT" />
        </intent-filter>
        -->
    </activity>

    ```

3.  Replace the values for `android:scheme`, `android:host`, and `android:path` with their corresponding values from your external client app or connected app. Here's a couple of examples.

    If the callback URL of your external client app is `testsfdc:///mobilesdk/detect/oauth/done`:

    - `android:scheme` is `testsfdc`.
    - `android:host` is `*`, meaning that it doesn't exist.
    - `android:path` is `/mobilesdk/detect/oauth/done`.

    If the callback URL of your external client app is `sfdc://login.salesforce.com/oauth/done`:

    - `android:scheme` is `sfdc`.
    - `android:host` is `login.salesforce.com`.
    - `android:path` is `/oauth/done`.

Here’s the updated portion of your `AndroidManifest.xml`, using the `testsfdc:///mobilesdk/detect/oauth/done` scheme.

```xml
<!-- Login activity -->
  <!--
     Launch mode of "singleTask" ensures that the activity isn't restarted
     by a callback from Chrome custom tab when auth flow is complete. This is
     required for the Chrome custom tab auth flow to work correctly.
  -->

  <!--
     To enable browser bath authentication, uncomment the lines below and replace
     'scheme', 'host' and 'path' with their corresponding values from your external client app or connected app.

     For example, if the callback URL of your external client app or connected app is
     "testsfdc:///mobilesdk/detect/oauth/done",
     'scheme' would be "testsfdc", 'host' would be "*" since it doesn't exist, and
     'path' would be "/mobilesdk/detect/oauth/done".

     If the callback URL is "sfdc://login.salesforce.com/oauth/done",
     'scheme' would be "sfdc", 'host' would be "login.salesforce.com",
     and 'path' would be "/oauth/done".
  -->


<activity android:name="com.salesforce.androidsdk.ui.LoginActivity"
  android:theme="@style/SalesforceSDK"
  android:launchMode="singleTask">
  <intent-filter>
    <data android:scheme="testsfdc"
      android:host="*"
      android:path="/mobilesdk/detect/oauth/done" />
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.BROWSABLE" />
    <category android:name="android.intent.category.DEFAULT" />
  </intent-filter>
</activity>
```

You're all set!

## See Also

- [Customize Your My Domain Login Page with Your Brand](https://help.salesforce.com/articleView?id=domain_name_login_branding.htm) in _Salesforce Help_.
- [“Mobile Device Management (MDM)”](https://help.salesforce.com/s/articleView?id=sf.mobile_security_mdm.htm) in _Salesforce Mobile App Security Guide_.
- For information on configuring iOS URL schemes, see [“Inter-App Communication” or “Custom URL Schemes” in the _App Programming Guide for iOS_ at developer.apple.com/documentation/.](https://developer.apple.com/documentation/).
