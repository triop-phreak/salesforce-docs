---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec24496b7b053bfb597b2a46ee001935b97b6f51faeae2b869d80fe7ced3edcc
title: Make Long-Running Callouts with Continuations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/apex/apex-continuations.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-continuations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b6cb38258ad8028816bd64b78f168d6a6eedc8361a64e1a42487473eef65500
products:
  - Salesforce Platform
---
# Make Long-Running Callouts with Continuations

Use the `Continuation` class in Apex to make a long-running request to an external web service. Process the response in a callback method. Continuations are the preferred way to manage callouts because they can provide substantial improvements to the user experience.

Using continuations has some advantages, including the capability to make callouts in parallel.

The framework queues up actions before sending them to the server. This mechanism is largely transparent to you when you’re writing code but it enables the framework to minimize network traffic by batching multiple actions into one request (XHR). The batching of actions is also known as boxcar’ing, similar to a train that couples boxcars together. Since continuations can be long-running requests, the framework essentially treats continuations as background actions. Continuations aren't boxcar'ed with other requests so they don't block other actions while they are running.

An asynchronous callout made with a continuation doesn’t count toward the Apex limit of synchronous requests that last longer than five seconds. Since Winter ‘20, all callouts are excluded from the long-running request limit so continuations no longer offer an advantage for working with limits compared to regular callouts. However, we recommend using continuations to manage callouts due to the improved user experience.

**See Also**

- [Batching of Apex Actions](https://developer.salesforce.com/docs/platform/lwc/guide/apex-batched-actions.md)
- [_Apex Reference Guide_: Continuation Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Continuation.htm)
- [_Apex Developer Guide_: Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts_named_credentials.htm)
