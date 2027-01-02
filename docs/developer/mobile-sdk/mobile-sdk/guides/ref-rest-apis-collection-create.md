---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a3f85c31952a0116cd5e76457cc65fb173c86457ce11ca5958bdf13846680ca
title: Collection Create
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-collection-create.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-collection-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2ec505a095a378e796bf05a9dce44d4ee4a2d0b62c876499cde13952f9e9d64
products:
  - Mobile App
---
# Collection Create

Creates a collection of records of the specified object type.

Mobile SDK provides a custom response object for parsing Collection request results. See [Collection Response](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-collection-response.md).

## Parameters

For collections, you can disallow partially successful results by specifying an all-or-none parameter. When you set this parameter to true, Mobile SDK rolls back the entire request if any record creation fails.

- API version (string)
- All or None (Boolean)
- Fields (array)

## iOS

### Swift

```nolang
let request = RestClient.shared.requestForCreate(allOrNone: allOrNone, records: records,
    apiVersion: nil)

```

### Objective-C

```nolang
- (SFRestRequest*) requestForCollectionCreate:(BOOL)allOrNone
                                      records:(NSArray<NSDictionary*>*)records
                                    apiVersion:(nullable NSString *)apiVersion;
```

## Android

### Kotlin

```kotlin
val request =
    RestRequest.getRequestForCollectionCreate(ApiVersionStrings.getVersionNumber(this),
        allOrNone, records)
```

### Java

```java
public static RestRequest getRequestForCollectionCreate(String apiVersion,
    boolean allOrNone, JSONArray records)
```

## React Native

```javascript
collectionCreate = <T>(
  allOrNone: boolean,
  records: Array<Record<string, unknown>>,
  successCB: ExecSuccessCallback<T>,
  errorCB: ExecErrorCallback,
): void
```

## See Also

- [“sObject Collections” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_sobjects_collections.htm)
