---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef8d15207cbb5e85e9e2f68cba79857a382c142999274c4286f436200a244d8b
title: Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-resources.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dca308661ebdfc72c8cb6b8e5dfba7f3b1e9a730ff3349cea53876e77a892739
products:
  - Mobile App
---
# Resources

Gets available resources for the specified API version, including resource name and URI.

## Parameters

- API version (string, optional)

## iOS

- Swift

  - :
    ```swift
    RestClient.shared.requestForResources()
    ```

- Objective-C

  - :

    ```nolang
    - (SFRestRequest *)requestForResources
        apiVersion:(nullable NSString *)apiVersion;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    fun getRequestForResources(apiVersion: String?): RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForResources(String apiVersion)
    ```

## See Also

- [“Resources by Version” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_discoveryresource.htm)
