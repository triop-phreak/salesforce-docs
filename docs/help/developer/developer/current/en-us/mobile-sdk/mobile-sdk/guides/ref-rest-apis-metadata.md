---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a3403d7ac807c3ce92751756278aae15f5930a88f80d6e22830059864fa5fd6
title: Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9131c3550e37ef52e2e1c9263ac6cd38eb865af1bf32615978e31d0cfa8770ed
products:
  - Mobile App
---
# Metadata

Describes metadata provided by sObject basic information for the specified object.

## Parameters

- API version (string)
- Object type (string)

## iOS

### Swift

- Delegate Method

  - :

    ```swift
    RestClient.shared.requestForMetadata(withObjectType:apiVersion:)
    ```

### Objective-C

- Delegate Method

  - :

    ```nolang

    - (SFRestRequest *)
              requestForMetadataWithObjectType:(NSString *)objectType
                                    apiVersion:(nullable NSString *)apiVersion;
    ```

## Android

- Kotlin

  - :

    ```kotlin
    fun getRequestForMetadata(apiVersion: String?, objectType: String?): RestRequest
    ```

- Java

  - :

    ```java
      public static RestRequest getRequestForMetadata(String apiVersion, String objectType)
    ```

## See Also

- [“sObject Basic Information” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_basic_info.htm)
