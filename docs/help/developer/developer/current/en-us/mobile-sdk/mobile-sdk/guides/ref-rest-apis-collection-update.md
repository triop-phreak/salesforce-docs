---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fcd6c0cc6e67b361a978f600ce9e067ee4b55f2fca5f48b2d2f65930c13aeab
title: Collection Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-collection-update.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-collection-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa5372c1f4156fef9e91704b43898f3c59cf87fcd56675ea5de0642c40842999
products:
  - Mobile App
---
# Collection Update

Updates the requested collection with the given records.

## Parameters

For collections, you can disallow partial updates by specifying an all-or-none parameter. When you set this parameter to true, Mobile SDK rolls back the entire request if any record update fails.

Mobile SDK provides a custom response object for parsing Collection request results. See [Collection Response](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-collection-response.md).

- API version (string, optional)
- "All or none" preference (Boolean)
- Records (array of sObjects)

## iOS

### Swift

```nolang
let request = RestClient.shared.requestForCollectionUpdate(allOrNone,
    records:records, apiVersion: apiVersion)
```

### Objective-C

```nolang
- (SFRestRequest*) requestForCollectionUpdate:(BOOL)allOrNone
                                      records:(NSArray<NSDictionary*>*)records
                                    apiVersion:(nullable NSString *)apiVersion;
```

## Android

### Kotlin

```kotlin
val request =
    RestRequest.getRequestForCollectionUpdate(ApiVersionStrings.getVersionNumber(this),
        allOrNone, records)
```

### Java

```java
public static RestRequest getRequestForCollectionUpdate(String apiVersion,
    boolean allOrNone, JSONArray records) throws JSONException
```

## React Native

```javascript
collectionUpdate= <T>(
allOrNone: boolean,
records: Array<Record<string, unknown>>,
successCB: ExecSuccessCallback<T>,
errorCB: ExecErrorCallback,
): void
```

## See Also

- [“sObject Collections” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_sobjects_collections.htm)
