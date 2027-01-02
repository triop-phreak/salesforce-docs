---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: eb741ca3f40be66099a3caee14070ce0cf0bceacc2e209e933796dfb7afdeaf4
title: Advanced Mule Concepts
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.12/advanced-mule-concepts.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.12/advanced-mule-concepts
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a1e091b45c1a90e934b52216facd1f71f11eb41cd4aa0c9eff137b109b8d48a7
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.12"
latest: false
---
---
product: Mule Runtime
version: 4.12
keywords: advanced, mule, concepts, runtime, engine
---

# Advanced Mule Concepts

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After you become familiar with the basics of Mule application development and Mule runtime engine
(Mule) concepts, you can focus on more advanced features, such as the execution engine, the
classloading isolation mechanism, and distributed file polling.

Learn about the [execution engine](https://docs.mulesoft.com/mule-runtime/4.12/execution-engine) to understand how Mule runtime engine processes
the operations in a Mule application flow, and to understand how to change the thread pools if
needed. Mule runtime engine uses execution metadata provided by operations in a flow to perform
autotuning.

The [classloading isolation](https://docs.mulesoft.com/mule-runtime/4.12/about-classloading-isolation) mechanism implemented in Mule 4 is
designed to make upgrades easier by preventing components from exposing their internal resources.
All components interact with each other through their defined APIs so that only exposed resources
can be accessed by other components. Classloading isolation ensures that a component’s internal
content is protected and can be changed any time, without affecting other components.

Mule 4 supports [distributed file polling](https://docs.mulesoft.com/mule-runtime/4.12/distributed-file-polling), which allows connectors to
read files from certain directories as they are created. Distributed file polling also makes it
possible to poll files in all cluster nodes.

Mule 4 also supports [distributed locking](https://docs.mulesoft.com/mule-runtime/4.12/distributed-locking), which provides the ability to
create locks for synchronizing access to resources within Mule components.

Learn more about [Mule data types](https://docs.mulesoft.com/mule-runtime/4.12/mule-data-types) to understand how Mule centralizes data access
across different components, and also how DataWeave uses this information to determine which reader
and writer to use.

You can refer to the [Javadocs](https://docs.mulesoft.com/mule-runtime/4.12/mule-4-api-javadoc) for Mule Kernel (the community edition of Mule
runtime engine) to learn definitions for classes, fields, and data types.

You can see a list of [third-party software](https://docs.mulesoft.com/mule-runtime/4.12/third-party-software-in-mule) that is included as part
of Mule runtime engine as internal dependencies.
