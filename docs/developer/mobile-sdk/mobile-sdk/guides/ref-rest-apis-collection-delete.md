---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7edd1ed2634befd2c32e96200cb9e9c0be740bace715be415ebb97dcb9384541
title: Collection Delete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-collection-delete.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-collection-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca632f103be94b3f4a3e1f1da4c92902c97f5f77a3cb940d5cc41cac9ef315b7
products:
  - Mobile App
---
# Collection Delete

Deletes the objects in a collection that match the given object IDs.

Mobile SDK provides a custom response object for parsing Collection request results. See [Collection Response](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-collection-response.md).

## Parameters

For collections, you can disallow partial updates by specifying an all-or-none parameter. When you set this parameter to true, Mobile SDK rolls back the entire request if any record deletion fails.

- API version (string)
- All or none (Boolean)
- Object Ids (array)

## iOS

### Swift

```nolang
let request = RestClient.shared.requestForDelete(allOrNone: allOrNone,
    withObjects: objectIds, apiVersion: nil)
```

### Objective-C

```nolang
- (SFRestRequest*)
requestForCollectionDelete:(BOOL)allOrNone
                  objectIds:(NSArray<NSString*>*)objectIds
                apiVersion:(nullable NSString *)apiVersion;
```

## Android

### Kotlin

```kotlin
val request =
    RestRequest.getRequestForCollectionDelete(ApiVersionStrings.getVersionNumber(this),
        allOrNone, objectIds)
```

### Java

```java
public static RestRequest getRequestForCollectionDelete(String apiVersion,
    boolean allOrNone, List<String> objectIds)
    throws UnsupportedEncodingException
```

## React Native

```javascript
collectionDelete = <T>(
  ids: Array<string>,
  successCB: ExecSuccessCallback<T>,
  errorCB: ExecErrorCallback,
): void
```

## See Also

- [“SObject Collections” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_sobjects_collections.htm)
