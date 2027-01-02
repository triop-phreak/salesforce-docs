---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b35b043abfc1803ab780e16d9bd37fb634b0abd3fc02aa50c748c493179b541
title: Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.4.0/integration.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/integration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd1282da12c2db355c2f39922f4c92c6f908050351d7c47aea1dfde1bb8b331c
products:
  - Salesforce Personalization
---
# Integration

## Add Your App to Your Dataset

To add your app to your dataset in the Personalization UI, do the following.

1. Log in to the Personalization UI and select the desired dataset.

   **note:** For an initial integration, we recommend using a non-production dataset.

2. From the left-hand menu, choose **Mobile** > **Native App Setup**.

   **note:** If this feature is disabled for your dataset, contact the Personalization support team to enable it.

3. In the **Platform** dropdown menu, select **Android**.
4. Enter a name for your app under **App Name**.
5. Enter the Android `applicationId` (from the app's `build.gradle`) under **ApplicationId**.
6. Click **Create New App**.

   **important:** You can add up to 8 native apps to a single dataset. However, deleting an app doesn't free up space for a new one.

## Add the Personalization SDK to Your App

To add the Personalization SDK to your app, do the following.

1. In your project-level `build.gradle` file, include `google()` and `mavenCentral()` in your repository list, as shown in the following example.

   ```
   repositories {
      // Google for nullability annotations from Android Support Library
      // See https://developer.android.com/topic/libraries/support-library/setup.html
      google()

      // ... existing repositories like jcenter() etc

      // Maven Central for Evergage:
      mavenCentral()
   }
   ```

2. In your app's module-level `build.gradle` file, include the latest version of Personalization as a dependency, as shown in the following example.

   ```
   dependencies {
      // ... existing dependencies
      implementation('com.evergage.android:evergage-android-sdk:1.4.0@aar') { transitive = true }
   }
   ```

## Initialize and Start Personalization in Your App

For sample code to call in your `Application.onCreate()` implementation to initialize and start the Personalization SDK, see the [`Evergage`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md) class documentation.

## Configure Personalization URL Scheme

To effortlessly manage test campaigns from the device in debug/debuggable builds, you must configure the app to use its Personalization-generated URL Scheme. For more information, see [`EvergageActivity`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage-activity.md).

## User Detail

You can use other methods to add information about the user. In the initialization example code, calling [`setUserId`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#setuserid) provides Personalization with the user's authenticated ID. If the user's ID is unknown at startup, you could call this method later to then send the user's ID with subsequent events.

## Attach Sources in Android Studio

**note:** Only supported by recent versions of Android Studio and Gradle.

Android Studio automatically downloads and attaches the Personalization Android SDK sources. Press the Command key (OSX) or Ctrl key (Windows) and click a non-internal Personalization class or method to go to the declaration and view the source.

If sources were not automatically added, you could manually attach the `-sources.jar` by doing the following.

1. Download the `-sources.jar` from [Maven Central](https://repo1.maven.org/maven2/com/evergage/android/evergage-android-sdk/1.4.0/evergage-android-sdk-1.4.0-javadoc.jar).
2. On the left sidebar, open the **Project Pane** and select the **Project** view from the dropdown menu. The default view is **Android**.
3. Under **External Libraries**, right-click the Personalization library (evergage-android-sdk-1.4.0) and select **Library Properties**.
4. Click the **+** icon in the bottom left corner.
5. Select the downloaded JAR file and click **OK**.

You can follow the same steps to attach the `-javadoc.jar` file and view the documentation locally. You could also view the documentation locally by downloading the `-javadoc.jar` from [Maven Central](https://repo1.maven.org/maven2/com/evergage/android/evergage-android-sdk/1.4.0/evergage-android-sdk-1.4.0-javadoc.jar) and opening `index.html`.

## Next

- To get started with tracking events and sending them from your app to Personalization, see [Tracking](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tracking.md).
