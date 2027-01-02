---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bc0e252f8dad14d42ed508f2fb73c355b70a45d6f11979011601374da285e5d
title: Error Using the Salesforce Mobile SDK with the Service Chat SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-android/guides/android-exclude-sfsdk.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-android/guide/android-exclude-sfsdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbb0844085bba215ef9dbe61aac43d832f981495f794b25dbdbd418a53dc1a05
products:
  - Service Cloud
---

# Error Using the Salesforce Mobile SDK with the Service Chat SDK

If you're trying to build a Service Chat SDK project that explicitly embeds the Salesforce Mobile SDK, exclude these two maven dependencies to prevent conflicts.

When building an app with both SDKs, you may encounter an error such as this error:

```java
Error: more than one library with package name 'com.salesforce.androidsdk.analytics'
```

Or this error:

```java
Duplicate zip entry [classes.jar:com/salesforce/androidsdk/smartstore/app/SmartStoreSDKManager.class]
```

To solve the problem, exclude the problematic dependencies from your `build.gradle` file.

```java
compile('com.salesforce.service:servicesdk:224.2.6')
{
    exclude group: 'com.salesforce.mobilesdk', module: 'SmartStore'
    exclude group: 'com.salesforce.mobilesdk', module: 'SalesforceSDK'
}
```
