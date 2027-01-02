---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51a6aa4432a678ab45af8e70dc837450acaa359fd85cda4d8f3d66aecec7cf21
title: SOQL Query
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-soql-query.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-soql-query.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d32e0294c8e44f0a78366c46a3ae5b6d0619284064a4f8277f988f7d3595c08
products:
  - Mobile App
---
# SOQL Query

Executes the given SOQL query and returns the requested fields of records that satisfy the query.

The `batchSize` parameter can range from 200 to 2,000 (default value) and is not guaranteed to be the actual size at runtime. By default, returns up to 2,000 records at once. If you specify a batch size, this request returns records in batches up to that size. Specifying a batch size does not guarantee that the returned batch is the requested size.

## Parameters

- API version (string, optional)
- Query (string)
- Batch size (integer)

## iOS

- Swift

  - :
    ```swift
    RestClient.shared.request(forQuery:apiVersion:batchSize:)
    ```

- Objective-C

  - :

    ```nolang
    - (SFRestRequest *)requestForQuery:(NSString *)soql
                            apiVersion:(nullable NSString *)apiVersion
                             batchSize:(NSInteger)batchSize;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    @Throws(UnsupportedEncodingException::class)
    fun getRequestForQuery(apiVersion: String?, q: String?): RestRequest
    ```

- Java

  - :

    ```java
    public static RestRequest
        getRequestForQuery(String apiVersion, String q)
        throws UnsupportedEncodingException

    public static RestRequest
        getRequestForQuery(String apiVersion, String q, int batchSize)
        throws UnsupportedEncodingException
    ```

## See Also

- [“Query” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_query.htm)
