---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdd5d366353a105b6fca6ba895316eca43ebf59b8386f6d3a2768d09b7d23998
title: Continuation-Specific Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/apex/apex-continuations-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-continuations-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c15eba8c7a28e28e0a4d7a6fb1cf3606e4d941e4b1f4ad1ed1e74614c07f55d6
products:
  - Salesforce Platform
---

# Continuation-Specific Limits

Because continuations can lead to multiple long-running actions, there are some limits on their usage.

The limits for using continuations in Apex are listed in the [Apex Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Continuation.htm).

Here are a few more limits specific to usage in Aura components.

## Up to three callouts per continuation

A single `Continuation` object can contain a maximum of three callouts.

## Serial processing for continuation actions

The framework processes actions containing a continuation serially from the client. The previous continuation action call must have completed before the next continuation action call is made. At any time, you can have only one continuation in progress on the client.

## DML operation restrictions

An Apex method that returns a `Continuation` object can’t perform Data Manipulation Language (DML) operations. DML statements insert, update, merge, delete, and restore data in Salesforce. If a DML operation is performed within the continuation method, the continuation execution doesn’t proceed, the transaction is rolled back, and an error is returned.

You can perform DML operations in the Apex callback method for the continuation.

**See Also**  


-   [Make Long-Running Callouts with Continuations](https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-continuations.md)
-   [Queuing of Server-Side Actions](https://developer.salesforce.com/docs/platform/aura-platform/controllers-server/controllers-server-actions-queue.md)

