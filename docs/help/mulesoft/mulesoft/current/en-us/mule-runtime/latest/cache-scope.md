---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4a65f84d028db03326ab935235874f7310cdb77ec968f3366f0d03b646e60bd1
title: Cache Scope
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/latest/cache-scope.md
canonical_url: https://docs.mulesoft.com/mule-runtime/latest/cache-scope
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 21be14c69a41f7b4f4837d95ea4b175e433f58a8d9e85ef82ada037fabe1aa68
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.13"
latest: true
---
---
product: Mule Runtime
version: 4.13
is-latest-version: true
keywords: cache, anypoint, studio
---

# Cache Scope

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Cache scope is for storing and reusing frequently called data. You can use a Cache scope to
reduce the processing load on the Mule instance and to increase the speed of message processing
within a flow. It is particularly effective for these tasks:

- Processing repeated requests for the same information.

- Processing requests for information that involve large repeatable streams.

When a message processor in a Mule app sends a message to the Cache scope, the parent flow expects
an output. The Cache scope processes the message payload, delivers the output to the parent flow,
and saves the output (that is, caches the response). The next time the Cache scope receives the same
kind of message payload, the scope can offer a cached response rather than invoking a potentially
time-consuming process again.

For instance, you can use a Cache scope to manage customer requests for flight information. Many
customers might request the same pricing information about flights from San Francisco to Buenos
Aires. Rather than using a lot of processing power to send separate requests to several airline
databases with each customer query, you can use a Cache scope to arrange to send a request to the
databases fewer times – say, once every ten minutes – and present users with the cached flight
pricing information. Where timeliness of data is not critical, Cache scope can save time and
processing power.

You can put any number of message processors (such as connectors or components) into a Cache scope
and configure the caching strategy to store the responses (which contain the payload of the response
message) produced by the processing that occurs within the scope.

The cache scope also works in clustered environments because the object store configured in the
caching strategy is shared across all nodes in the cluster.

## Caching Process

The Cache scope caches repeatable streams. It does not cache nonrepeatable streams, which can be
read only once before they are lost. By default, all streams are repeatable in Mule unless a
component’s streaming strategy is configured to be nonrepeatable.

In general, the caching process follows this sequence:

1.  A message enters the Cache scope.

2.  The Cache scope determines whether the message payload is nonrepeatable.

3.  The Cache scope generates a key to identify the message’s payload.

    By default, Mule uses an `SHA256KeyGenerator` and a SHA256 digest to generate a unique key for
    the message payload. However, you can define a custom key by setting a Key Expression in your
    caching strategy.

4.  The Cache scope compares the newly generated key to cached responses that it has previously
    processed and saves it in the ObjectStore you set up (recommended) or in the default
    `InMemoryObjectStore`.

    - If there is no cached response (a _cache miss_), the Cache scope processes the new message and
      produces a response.

      It also saves the resulting response in the object store (if the response is repeatable).

    - If there is a cached response (a _cache hit_), the caching strategy generates a response that
      combines data from both the new request and the cached response.

      If the generated response is a nonrepeatable stream, the scope does not cache the response.

5.  The Cache scope pushes the response out into the parent flow for continued processing.

## Caching Strategy

A caching strategy defines the actions a Cache scope takes when a message enters its sub-flow. By
default, the Cache scope uses a caching strategy that stores data in an in-memory object store. You
can create a custom caching strategy that references an existing object store, or you can create a
new custom object store to use in this caching strategy.

You can configure the cache size, expiration time, and maximum allowed entries by setting these
values in the object store that you define or reference from the caching strategy. You can also
configure a caching strategy to synchronize access to the cache, to avoid different message
processors from using the cache at the same time.

Your caching strategy can also reference a Key Expression for the object store, which is a DataWeave
expression that creates the key for storing the payload in the object store.

The Cache scope persists only the message (payload and attributes) in the object store, not the full
Mule event. Because these Java-based customizations require the full Mule event, they’re deprecated:

> [!WARNING] Key Generator, Response Generator, and Event Copy Strategy are deprecated because they
> require Java implementations that operate on the full Mule event.
>
> Applications with a `minMuleVersion` of 4.13 or later can’t use these customizations: Anypoint
> Studio doesn’t show them, and deploying such an application fails if any of them is configured.
> Applications with an earlier `minMuleVersion` can continue to use them.

For details, see [Set Up a Caching Strategy](https://docs.mulesoft.com/mule-runtime/latest/cache-scope-strategy).

## Filters

Instead of processing all message payloads that it receives, the Cache scope can exclude specific
payloads from the Cache scope flow based on an DataWeave expression.

## Example

In Anypoint Studio, you can download and open the example project _Cache Scope with Salesforce
Contacts_ from Anypoint Exchange to learn more about how to use the Cache scope. This example caches
fetched data from Salesforce. When a query is issued to request the data again, results are returned
from cache and a new call to Salesforce is not made.

To download and open this example project while you are in Anypoint Studio, click the Exchange icon
in the upper-left corner. Then, in the window that opens, log into Anypoint Exchange and search on
the name of the project.

## See Also

- [Configure the Cache Scope](https://docs.mulesoft.com/mule-runtime/latest/cache-scope-to-configure)

- [Set Up a Caching Strategy](https://docs.mulesoft.com/mule-runtime/latest/cache-scope-strategy)

- [Streaming in Mule Applications](https://docs.mulesoft.com/mule-runtime/latest/streaming-about)

- [Feature Flagging Mechanism](https://docs.mulesoft.com/mule-runtime/latest/feature-flagging)
