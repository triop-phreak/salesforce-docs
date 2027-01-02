---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43bd0fe76671e8165e627494b4dd13c10f232f0ad501a7c4fe4333e9f44909b2
title: Using Files in Android Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/files-android.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/files-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4489eddb7e0ae166b5ab15aa60a90b46e66110cdb568ab23f029d2a8bf52058
products:
  - Mobile App
---
# Using Files in Android Apps

The `FileRequests` class provides static methods for creating `RestRequest` objects that perform file operations. Each method returns the new `RestRequest` object. Applications then call the `ownedFilesList()` method to retrieve a `RestRequest` object. It passes this object as a parameter to a function that uses the `RestRequest` object to send requests to the server:

```java
performRequest(FileRequests.ownedFilesList(null, null));
```

This example passes null to the first parameter (`userId`). This value tells the `ownedFilesList()` method to use the ID of the context, or logged-in, user. The second null, for the `pageNum` parameter, tells the method to fetch the first page of results.

For native Android apps, file management classes and methods live in the `com.salesforce.androidsdk.rest.files` package.

**See Also**

- [Files API Reference](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/reference-files.md)
