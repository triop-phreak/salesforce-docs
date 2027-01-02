---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd63180441f6f90950cd808c4b12604a31abb77d8fcf85dbfbce3612a3d65ea3
title: Batching of Server-side Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/controllers-server/controllers-server-actions-batching.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-batching.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06e3f219e11290c6068c2e899448e4d9e2f50767f689bc777f5e7cea5a397426
products:
  - Salesforce Platform
---

# Batching of Server-side Actions

Multiple queued actions are batched together into a group, and then sent to the server in a single request (XHR) to minimize network round trips. The batching of actions is also known as boxcar’ing, similar to a train that couples boxcars together.

**important:** The framework doesn’t guarantee any specific order of execution of actions or action callbacks. XHR responses can return in a different order than the order in which the XHR requests were sent due to server processing time. If two actions must execute sequentially, the component must orchestrate the ordering. For example, the component can enqueue the first action. Then, in the first action’s callback, the component can enqueue the second, dependent action.

All actions sent in the same boxcar are processed in one transaction. If you see an error for “uncommitted work pending”, it’s possible that a later action can’t be completed due to uncommitted work for an earlier action in the same transaction. For example, if the first action updates a record, an Apex callout in a second action can’t be completed due to the uncommitted work from the first action.

The server returns the XHR response to the client when **all** actions have been processed on the server. If a long-running action is in the boxcar, the XHR response is held until that long-running action completes.

**note:** Set a long-running action as a background action to send that action separately from foreground actions. The separate transmission ensures that the background action doesn’t impact the response time of the foreground actions. The motivation for background actions is to isolate long-running actions into a separate request to avoid slowing the response for foreground actions. See [Foreground and Background Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-background-actions.md) for additional details.

-   **[Boxcar Grouping and Optimization](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-boxcar-dynamic.md)**  


    On the client, the Aura Framework uses a process called *boxcar’ing* to group together multiple server-side controller actions into one network request. Boxcar’ing requests uses network resources more efficiently than sending each action separately.

-   **[Manage Synchronous Action Dependencies](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-manage-dependencies.md)**  


    When your code has dependencies that require a prior action to complete, don’t call the dependent actions until the earlier action completes. For example, render a dependent element conditionally, based on the result of the earlier action being available. Or call the dependent action from the earlier action’s callback function. This ensures that the dependent call isn’t made until after the earlier call completes.

-   **[Disable Dynamic Boxcar Optimization for Aura Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-disable-boxcar-optimization.md)**  


    Dynamic boxcar optimization improves performance for most Lightning components and apps, including Lightning Experience itself. If your org has components that are adversely affected by dynamic boxcar optimization, you can disable it for your org in Setup.


