---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8dd25c2bf1217700662c5a78165506eb6d6109558d7512081562a59fad8fd73
title: Make Long-Running Callouts with Continuations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/apex/apex-continuations.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-continuations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc575482bd2b7455cdfd01a6487cd76281182b36228422f536fcac1022c49a72
products:
  - Salesforce Platform
---

# Make Long-Running Callouts with Continuations

Use the `Continuation` class in Apex to make a long-running request to an external web service. Process the response in a callback method. Continuations are the preferred way to manage callouts because they can provide substantial improvements to the user experience.

Using continuations has some advantages, including the capability to make callouts in parallel.

The framework queues up actions before sending them to the server. This mechanism is largely transparent to you when you’re writing code but it enables the framework to minimize network traffic by batching multiple actions into one request (XHR). The batching of actions is also known as boxcar’ing, similar to a train that couples boxcars together. Since continuations can be long-running requests, the framework essentially treats continuations as background actions. Continuations aren't boxcar'ed with other requests so they don't block other actions while they are running.

An asynchronous callout made with a continuation doesn’t count toward the Apex limit of synchronous requests that last longer than five seconds. Since Winter ’20, all callouts are excluded from the long-running request limit so continuations no longer offer an advantage for working with limits compared to regular callouts. However, we recommend using continuations to manage callouts due to the improved user experience.

-   **[Work with a Continuation in an Apex Class](https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-continuations-apex.md)**  


    To work with a continuation in an Apex class, use the Apex `Continuation` object.

-   **[@AuraEnabled Annotations for Continuations](https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-continuations-auraenabled.md)**  


    Continuations use the `@AuraEnabled` annotation for Apex code. Here are the rules for usage.

-   **[Aura Component Continuations Example](https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-continuations-aura-example.md)**  


    Here’s the markup for a component with a button that starts the process of calling a continuation.

-   **[Continuation-Specific Limits](https://developer.salesforce.com/docs/platform/aura-platform/guide/apex-continuations-limits.md)**  


    Because continuations can lead to multiple long-running actions, there are some limits on their usage.


**See Also**  


-   [Queuing of Server-Side Actions](https://developer.salesforce.com/docs/platform/aura-platform/controllers-server/controllers-server-actions-queue.md)
-   [*Apex Reference Guide*: Continuation Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Continuation.htm)
-   [*Apex Developer Guide*: Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts_named_credentials.htm)

