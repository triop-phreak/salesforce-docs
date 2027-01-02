---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 345a93e491f7fa1cdddd8361c4ae2942bf12288b57c09788833a9bd976223e2b
title: Describe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-describe.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-describe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66d3ae2b5037dbf3bb856ef4209e086ee05de4ab060bbb57bba7abc09570830a
products:
  - Mobile App
---
# Describe

Completely describes the object’s metadata at all levels, including fields, URLs, and child relationships.

## Parameters

- API version (string)
- Object type (string)

## iOS

### Swift

- Delegate Method

  - :
    ```swift
    RestClient.shared.requestForDescribe(withObjectType:)
    ```

- Block Method

  - :
    ```swift
    describe(_:onFailure:onSuccess:)
    ```

### Objective-C

- Delegate Method

  - :

    ```nolang

    - (SFRestRequest *)
              requestForDescribeWithObjectType:(NSString *)objectType
                                    apiVersion:(nullable NSString *)apiVersion;
    ```

- Block Method

  - :
    ```nolang
    - (SFRestRequest *) performDescribeWithObjectType:(NSString *)objectType
    	                                 failBlock:(SFRestFailBlock)failBlock
    	                             completeBlock:(SFRestDictionaryResponseBlock)completeBlock;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    fun getRequestForDescribe(apiVersion: String?, objectType: String?): RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForDescribe(String apiVersion, String objectType)
    ```

## See Also

- [“sObject Describe” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_describe.htm)
