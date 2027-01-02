---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20d3f5043c0a58e001b698d08dc9ff1cfd10c4b5ff993f4b44c41c3bf7c13bb0
title: Create
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-create.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 920c9542e7ee4a04888641cb8d966eec6657376a486977aac9f2004f1ff224dd
products:
  - Mobile App
---
# Create

Creates a record of the specified object type.

## Parameters

- API version (string)
- Object type (string)
- (Optional) Map of each field’s name (string) to an object containing its value

## iOS

- Swift

  - :
    ```swift
    RestClient.shared.requestForCreate(withObjectType:fields:)
    ```

- Objective-C

  - :

    ```nolang
    - (SFRestRequest *)requestForCreateWithObjectType:(NSString *)objectType
                                              fields:(nullable NSDictionary<NSString*, id> *)fields
                                           apiVersion:(nullable NSString *)apiVersion;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    fun getRequestForCreate(apiVersion: String?, objectType: String?,
        fields: Map<String?, Any?>?): RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForCreate(String apiVersion,
        String objectType, Map<String, Object> fields)
    ```

## See Also

- [“sObject Basic Information” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_basic_info.htm)

```

```
