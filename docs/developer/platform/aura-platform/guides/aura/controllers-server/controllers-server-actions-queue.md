---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40d9f6e9f067ed4aeb198280e7c20fd66cd33479c2e6e706d5cf3f365307e798
title: Queuing of Server-Side Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/controllers-server/controllers-server-actions-queue.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-queue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2b6de37ba543c6f375afffa39b70edc2ff5dca9f3ae92ca7126c047e29ea1ce
products:
  - Salesforce Platform
---

# Queuing of Server-Side Actions

The framework queues up actions before sending them to the server. Actions are grouped together into batches, and then sent to the server together. This process enables the framework to reduce network traffic by batching multiple actions into fewer, more efficient requests.

The framework uses a stack to track the actions to send to the server. When the browser finishes processing events and JavaScript on the client, enqueued actions on the stack are sent to the server in a batch or _boxcar_. Multiple actions sent in the same boxcar are processed in one transaction.

This mechanism is largely transparent to you when you’re writing code, as long as you follow a few simple guidelines. The most important thing to keep in mind is that actions and responses are asynchronous. Responses to actions can return in a different order than they were sent. If one action depends on the results of another, **you** must manage the sequence and timing of the actions in your code. See [Batching of Server-side Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-batching.md) for more details and guidelines.

-   **[Batching of Server-side Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-batching.md)**  


    Multiple queued actions are batched together into a group, and then sent to the server in a single request (XHR) to minimize network round trips. The batching of actions is also known as _boxcar’ing_, similar to a train that couples boxcars together.

-   **[Foreground and Background Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-background-actions.md)**  


    Actions run in the foreground by default. You can set an action to run in the background. This feature is useful if you want your app to remain responsive to a user while it executes a low priority, long-running action. A rough guideline is to use a background action if it takes more than a few seconds for the response to return from the server.


**See Also**  


-   [Action Limits and Considerations](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-limits.md)
-   [Action States](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-states.md)

