---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c5b6030575a303ecc1d3009625d9aef41ded87a707bd9ec54518617caa2091a
title: Batch and Composite Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-rest-apis-batch-composite.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-rest-apis-batch-composite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d041ad3a3298fe9fdd59fb4a994369af5af9aaaa731e239b79341ca7b7f9b8e9
products:
  - Mobile App
---
# Batch and Composite Requests

Batch and composite APIs pose special challenges, because they handle multiple requests in a single call. Mobile SDK classes take the pain out of building and configuring these complex requests.

## Batch and Composite Request Classes

- Request:

  - `BatchRequest`
  - `CompositeRequest`

- Builder:

  - `BatchRequestBuilder`
  - `CompositeRequestBuilder`

- Response:

  - `BatchResponse`
  - `CompositeRequestBuilder`

These classes make it easy to create batch and composite requests. To use them:

1.  Create a builder instance. For batch requests, you can optionally set `haltOnError` property to true:

    - Kotlin

      - :
        ```kotlin
val builder = BatchRequest.BatchRequestBuilder()
// Optional; defaults to false
builder.setHaltOnError(true)
```


    - Java
      - :
        ```nolang
BatchRequest.BatchRequestBuilder builder =
    new BatchRequest.BatchRequestBuilder();
// Optional; defaults to false
builder.setHaltOnError(true);
```


    For composite requests, you can optionally set the `allOrNone` rollback property to true.

    - Kotlin

      - :
        ```kotlin
val builder = CompositeRequest.CompositeRequestBuilder()
// Optional; defaults to false
builder.setAllOrNone(true)
```


    - Java

      - :
        ```nolang
CompositeRequest.CompositeRequestBuilder builder =
    new CompositeRequest.CompositeRequestBuilder();
// Optional; defaults to false
builder.setAllOrNone(true);
```


2.  As you create REST requests, add them to the builder object. For batch requests:

    - Kotlin

      - :
        ```kotlin
      builder.addRequest(request)
```


    - Java

      - :
        ```
      builder.addRequest(request);
```


    With composite requests, you also provide a reference ID as described in the _REST API Developer Guide_. You specify this ID when you add the `RestRequest` object:

    - Kotlin

      - :
        ```kotlin
      builder.addRequest(referenceId, request)
```


    - Java

      - :
        ```nolang
      builder.addRequest(referenceId, request);
```


3.  When you’re ready, call the builder object’s build method:

    - Kotlin

      - :
        ```kotlin
      builder.build(ApiVersionStrings.VERSION_NUMBER)
```


    - Java

      - :
        ```nolang
      builder.build(ApiVersionStrings.VERSION_NUMBER);
```


    Each build method returns a specialized `RestRequest` object (`BatchRestRequest` or `CompositeRestRequest` instance) that you can send through the shared `RestClient.sendAsync()` method.

    **tip:** To use an older API version as the default argument, pass a literal string in the format “v42.0”.

4.  Responses to batch and composite requests arrive as instances of the response class (`BatchResponse` or `CompositeResponse`).

## See Also

- [“Batch” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/requests_composite_batch.htm)
- [“Composite” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_composite.htm)
