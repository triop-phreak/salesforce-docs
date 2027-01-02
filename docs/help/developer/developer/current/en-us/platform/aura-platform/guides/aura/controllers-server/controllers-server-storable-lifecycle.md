---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 892a14f84dab49ddb8289a48101728d9d9093664e670832526d35a3fd9153866
title: Lifecycle of Storable Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/controllers-server/controllers-server-storable-lifecycle.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-storable-lifecycle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a52fbb61523741a5b9588759552fb93ed9429b7c072557bd936f26451a762c9f
products:
  - Salesforce Platform
---

# Lifecycle of Storable Actions

This image describes the sequence of callback execution for storable actions.

**note:** An action might have its callback invoked more than once:

-   First with the cached response, if it’s in storage.
-   Second with updated data from the server, if the stored response has exceeded the time to refresh entries.

![Storable Action Lifecycle](https://developer.salesforce.com/media/aura-platform/storable_action_lifecycle.png)

## Cache Miss

If the action is not a cache hit as it doesn’t match a storage entry:

1.  The action is sent to the server-side controller.
2.  If the response is `SUCCESS`, the response is added to storage.
3.  The callback in the client-side controller is executed.

## Cache Hit

If the action is a cache hit as it matches a storage entry:

1.  The callback in the client-side controller is executed with the cached action response.
2.  If the response has been cached for longer than the refresh time, the storage entry is refreshed.

    When an application enables storable actions, a refresh time is configured. The refresh time is the duration in seconds before an entry is refreshed in storage. The refresh time is automatically configured in Lightning Experience and the Salesforce mobile app.

3.  The action is sent to the server-side controller.
4.  If the response is `SUCCESS`, the response is added to storage.
5.  If the refreshed response is different from the cached response, the callback in the client-side controller is executed for a second time.

**See Also**  


-   [Storable Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-storable-actions.md)
-   [Enable Storable Actions in an Application](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-storable-enable.md)

