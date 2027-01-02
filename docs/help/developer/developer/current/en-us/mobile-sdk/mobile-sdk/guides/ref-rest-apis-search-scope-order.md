---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9a2e86c8cfc248eca9b3d41694660a21fad23279ec37b25bc83ee79c14acf09
title: Search Scope and Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-search-scope-order.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-search-scope-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a62b31e8a20a81664d7dbd256a8ed4fc0cdb5d437e7d68f1ae8c34742143b078
products:
  - Mobile App
---
# Search Scope and Order

Gets an ordered list of objects in the current user’s default global search scope.

## Parameters

- API version (string, optional)

## iOS

- Swift

  - :
    ```swift
    RestClient.shared.requestForSearchScopeAndOrder(apiVersion:)
    ```

- Objective-C

  - :

    ```nolang
    - (SFRestRequest *)requestForSearchScopeAndOrder
        apiVersion:(nullable NSString *)apiVersion;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    fun getRequestForSearchScopeAndOrder(apiVersion: String?): RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForSearchScopeAndOrder(String apiVersion)
    ```

## See Also

- [“Search Scope and Order” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_search_scope_order.htm)
