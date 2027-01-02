---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce535ad210f317cb513fae3848f38d94e51f39bff0cb9b83c8d1b11396c0be71
title: SOSL Search
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-search.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63ee9c8b1be4744109429b0b5998645db4a09d869ca509f44be3944af419e69c
products:
  - Mobile App
---
# SOSL Search

Performs the given SOSL search.

Executes the given SOQL query and returns the requested fields of records that satisfy the query.

The `batchSize` parameter can range from 200 to 2,000 (default value) and is not guaranteed to be the actual size at runtime. By default, returns up to 2,000 records at once. If you specify a batch size, this request returns records in batches up to that size. Specifying a batch size does not guarantee that the returned batch is the requested size.

## Parameters

- API version (string, optional)
- SOSL query (string)

## iOS

- Swift

  - :
    ```swift
    RestClient.shared.request(forSearch:apiVersion:)
    ```

- Objective-C

  - :

    ```nolang
    - (SFRestRequest *)requestForSearch:(NSString *)sosl
                             apiVersion:(nullable NSString *)apiVersion;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    @Throws(UnsupportedEncodingException::class)
    fun getRequestForSearch(apiVersion: String?, q: String?): RestRequest
    ```

- Java

  - :

    ```java

    public static RestRequest getRequestForSearch(String apiVersion, String q)
        throws UnsupportedEncodingException
    ```

## See Also

- [“Search” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_search.htm)
