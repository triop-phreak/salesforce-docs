---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b2a93a54dace97a851dca5291b8b5d78a0082b46fbccfcaffe978dbfd4ac6a3
title: SOQL Query All
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-soql-query-all.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-soql-query-all.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d878d84e32bfd33926c76fa88ff541b9f861dfbcff458255825f48cd6003af5
products:
  - Mobile App
---
# SOQL Query All

Executes the given SOQL string. The result includes all current and deleted objects that satisfy the query.

The `batchSize` parameter can range from 200 to 2,000 (default value) and is not guaranteed to be the actual size at runtime. By default, returns up to 2,000 records at once. If you specify a batch size, this request returns records in batches up to that size. Specifying a batch size does not guarantee that the returned batch is the requested size.

## Parameters

- API version (string, optional)
- Query (string)

## iOS

- Swift

  - :
    ```swift
    RestClient.shared.request(forQueryAll:apiVersion:)
    ```

- Objective-C

  - :
    ```nolang
    - (SFRestRequest *)requestForQueryAll:(NSString *)soql
                               apiVersion:(nullable NSString *)apiVersion;
    ```

## Android

Not supported.

## See Also

- [“QueryAll” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_queryall.htm)
