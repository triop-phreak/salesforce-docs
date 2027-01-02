---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec67f7265adac5cd7d45a1f1c8945d51442b5ff26e6ccdb0a63171be14b7d53b
title: Delete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-delete.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f497d5be1c239f34b96df39af5a043bc7c5d31984de6e4d573d7fc770bc8ab4
products:
  - Mobile App
---
# Delete

Deletes the object of the given type and the given ID

## Parameters

- API version (string)
- Object type (string)
- Object ID (string)

## iOS

- Swift

  - :
    ```swift
    RestClient.shared.requestForDelete(withObjectType:objectId:)
    ```

- Objective-C

  - :

    ```nolang
    - (SFRestRequest *)requestForDeleteWithObjectType:(NSString *)objectType
                                            objectId:(NSString *)objectId
                                           apiVersion:(nullable NSString *)apiVersion;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    fun getRequestForDelete(apiVersion: String?, objectType: String?, objectId: String?): RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForDelete(String apiVersion, String objectType, String objectId)
    ```

## See Also

- [“SObject Rows” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_retrieve.htm)

```

```
