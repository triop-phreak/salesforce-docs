---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1871f3a9bbd8876db7352129c0d23b05eeb08d882cfe3abcc4fb4a812d5ba865
title: Collection Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-collection-retrieve.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-collection-retrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ad62335aa0de38d656a9236d22b7e017470f84224ba93fb2fd52df97c527fd9
products:
  - Mobile App
---
# Collection Retrieve

Retrieves a collection of objects of the given object type that match the given object IDs.

Mobile SDK provides a custom response object for parsing Collection request results. See [Collection Response](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-collection-response.md).

## Parameters

If you provide a field list, Mobile SDK retrieves only those fields. Otherwise, it returns all accessible standard and custom fields.

- API version (string, optional)
- Object type (string)
- Object IDs (array)
- Field list (array)

## iOS

### Swift

```nolang
let request = RestClient.shared.requestForRetrieve(withObjectType: objectType,
    objectIds: objectIds!, fieldList: fieldList!, apiVersion: nil)

```

### Objective-C

```nolang
- (SFRestRequest*) requestForCollectionRetrieve:(NSString*)objectType
                                      objectIds:(NSArray<NSString*>*)objectIds
                                      fieldList:(NSArray<NSString*>*)fieldList
                                      apiVersion:(nullable NSString *)apiVersion;
```

## Android

### Kotlin

```kotlin
val request =
    RestRequest.getRequestForCollectionRetrieve(ApiVersionStrings.getVersionNumber(this),
        objectType, objectIds, fieldList)
```

### Java

```java

RestRequest getRequestForCollectionRetrieve(String apiVersion, String objectType,
    List<String> objectIds, List<String> fieldList)
```

## React Native

```javascript
collectionRetrieve = <T>(
  objectType: string,
  ids: Array<string>,
  fields: Array<string>,
  successCB: ExecSuccessCallback<T>,
  errorCB: ExecErrorCallback,
): void
```

## See Also

- [“sObject Collections” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_sobjects_collections.htm)
