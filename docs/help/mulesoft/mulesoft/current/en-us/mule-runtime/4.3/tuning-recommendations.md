---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b3a6b6d92745880dbdb805e26d8ca15905aca71979b9c49319ca7f3bad1f2930
title: Tuning Recommendations
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.3/tuning-recommendations.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.3/tuning-recommendations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 43290a36bb4f588000a3fd74157f0ee89f492583b25697b5e216bacaff3c0a43
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
---
product: Mule Runtime
version: 4.3
---

# Tuning Recommendations

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Mule 4 provides self-tuning execution, which adjusts itself for optimal performance according to the
underlying operating conditions of the environment where you deploy Mule runtime engine (Mule).  
Self-tuning allows you to focus on the specifics of your application rather than Mule internals,
which eases the optimization process. Additionally, Mule comes to you already tuned for optimal
performance for most common use cases, and changing any parameter is advised against unless you
fully understand the implications of doing so.

There are tuning recommendations that you can apply at the application level and benefit your
specific use case.

## Repeatable vs Non-repeatable Streaming

Understand which streaming strategy results in the best flow performance for your use case:

- A repeatable stream (read payload more than once)

- A non-repeatable stream (read payload only once)

See [Repeatable vs Non-repeatable Streaming](https://docs.mulesoft.com/mule-runtime/4.3/tuning-repeatable-nonrepeatable) for details.

## Back-Pressure and MaxConcurrency

Understand back-pressure and learn how to use the `maxConcurrency` parameter to tune the number of
concurrent messages sent to your flow.

See [Back-Pressure and MaxConcurrency](https://docs.mulesoft.com/mule-runtime/4.3/tuning-backpressure-maxconcurrency) for details.

## Backend Server Response Time

Understand if the average latency and throughput of backend servers is limiting the scalability or
performance of your application.

See [Backend Server Response Time](https://docs.mulesoft.com/mule-runtime/4.3/tuning-backend-server) for details.

## Caching

Understand when to use cache and which cache-strategy to follow, based on key aspects of your data.
Mule offers some customizable mechanisms, such as Cache Scope and the HTTP Caching API Gateway
policy, to enable cache according to your needs.

See [Caching](https://docs.mulesoft.com/mule-runtime/4.3/tuning-caching) for details.

## Pooling Profiles

Pooling components helps process simultaneous incoming requests. Understand how to add add
`pooling-profile` to connectors when performance tests show that it is necessary.

See [Pooling Profiles](https://docs.mulesoft.com/mule-runtime/4.3/tuning-pooling-profiles) for details.

## Domains

Using domains provides a central repository for all the shared resources, facilitating the
class-loading process. Domains enhance performance when you deploy multiple services on the same
on-premises instance of Mule runtime engine.

See [Domains](https://docs.mulesoft.com/mule-runtime/4.3/tuning-domains) for details.

## Logging

Understand why asynchronous logging performs better than synchronous logging.

See [Logging](https://docs.mulesoft.com/mule-runtime/4.3/tuning-logging) for details.

## Batch Processing

Mule can process messages in batches, but batch processing requires having enough available memory
to process the threads in parallel, which means moving the records from persistent storage into RAM
in a fixed-size block. Understand how to configure the batch block size property for your
application.

See [Batch Processing](https://docs.mulesoft.com/mule-runtime/4.3/tuning-batch-processing) for details.

## Application Design Best Practices

Following certain practices at the design phase helps you to achieve better performance for your
Mule apps.

See [Application Design](https://docs.mulesoft.com/mule-runtime/4.3/tuning-app-design) for details.

## See Also

- [Performance Tuning Guide](https://docs.mulesoft.com/mule-runtime/4.3/tuning-guide)
