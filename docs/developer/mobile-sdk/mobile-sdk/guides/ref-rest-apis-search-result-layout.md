---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ee69eeeaa77abd1518204e0c490002f814951a819dd5b4d8c08f70235a9d935
title: Search Result Layout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-search-result-layout.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-search-result-layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a939418746eba36e085395228450b3921abc08c4a99e2361454c563ab2fc564
products:
  - Mobile App
---
# Search Result Layout

Gets the search result layout for up to 100 objects with a single query.

## Parameters

- API version (string, optional)
- Object list (list of strings)

## iOS

- Swift

  - : For the object list, set `forSearchResultLayout` to a string of comma-separated object names.

    ```swift
    RestClient.shared.request(forSearchResultLayout:apiVersion:)
    ```

- Objective-C

  - :

    ```nolang

    - (SFRestRequest *)
          requestForSearchResultLayout:(NSString*)objectList
                            apiVersion:(nullable NSString *)apiVersion;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    @Throws(UnsupportedEncodingException::class)
    fun getRequestForSearchResultLayout(apiVersion: String?,
        objectList: List<String>): RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForSearchResultLayout(String apiVersion, List<String> objectList) throws UnsupportedEncodingException
    ```

## See Also

- [“Search Result Layouts” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_search_layouts.htm)
