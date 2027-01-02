---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dacacf83bf61507b33341603a7ad49985fc2fa29c4b2fe6335beee8ad0d8c057
title: Using Maven to Update Mobile SDK Libraries in Android Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-update-maven.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-update-maven.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3e7621411e683b6b6d5ee03d71f59967d588da820fa44d59fc79d433f4787c3
products:
  - Mobile App
---
# Using Maven to Update Mobile SDK Libraries in Android Apps

Beginning in Mobile SDK 9.2.0, native Android libraries are available at Maven Central. To consume a Mobile SDK library, you add a single line to the dependencies section of your app’s `build.gradle` file.

To import a library from [Maven Central](https://search.maven.org/search?q=SalesforceSDK) with Gradle, you add a `implementation` statement to the `dependencies` section of your project’s `build.gradle` file. To update a library with Gradle, you simply change its version number in the `implementation` statement to the updated version, and then resync your libraries.

## The Details

Here’s what a typical Gradle `dependencies` section looks like:

```
dependencies {
    classpath 'com.android.tools.build:gradle:7.0.2'
}
```

An `implementation` statement takes the form:

```
implementation '<groupID>:<artifactID>:<version>'
```

For Mobile SDK libraries:

- _`groupID`_ is `'com.salesforce.mobilesdk'`
- _`artifactID`_ is `SalesforceSDK`, `SalesforceHybrid`, `SmartStore`, or `MobileSync`
- _`version`_ is _`x.x.x`_ (for example, `9.2.0`)

The `implementation` statement imports not only the specified library, but also all its dependencies. As a result, you never have to explicitly compile SalesforceAnalytics, for example, because every other library depends on it. It also means that you can get everything you need with just one statement.

To import Mobile SDK 9.2.0 libraries, add one of the following lines:

- For the SalesforceSDK library:

  `implementation 'com.salesforce.mobilesdk:SalesforceSDK:9.2.0'`

- For the SmartStore library (also imports the SalesforceSDK library):

  `implementation 'com.salesforce.mobilesdk::9.2.0'`

- For the Mobile Sync library (also imports the SalesforceSDK and SmartStore libraries):

  `implementation 'com.salesforce.mobilesdk:MobileSync:9.2.0'`

- For the SalesforceHybrid library (imports the SalesforceSDK, SmartStore, Mobile Sync, and Apache Cordova libraries):

  `implementation 'com.salesforce.mobilesdk:SalesforceHybrid:9.2.0'`

- For the SalesforceReact library (imports the SalesforceSDK, SmartStore, and Mobile Sync libraries):

  `implementation 'com.salesforce.mobilesdk:SalesforceReact:9.2.0'`

**note:** - Mobile SDK enforces a few coding requirements for proper initialization and configuration. To get started, see [Android Application Structure](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-application-structure.md).
