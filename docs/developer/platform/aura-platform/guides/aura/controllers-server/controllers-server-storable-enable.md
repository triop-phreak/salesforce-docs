---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca713446a9e4ebbf63becef86ee49ab030c81ec0c3b3c5bb4f795ded8bb524ba
title: Enable Storable Actions in an Application
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/controllers-server/controllers-server-storable-enable.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-storable-enable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1a4165d0845f7dc8f1837bafbd49931dcdb3f35509c0ba07e67b1541a38df98
products:
  - Salesforce Platform
---

# Enable Storable Actions in an Application

To use storable actions in a standalone app (`.app` resource), you must configure client-side storage for cached action responses.

**note:** Client-side storage is automatically configured in Lightning Experience and the Salesforce mobile app. A component shouldn’t assume a cache duration because it may change as we optimize the platform.

To configure client-side storage for your standalone app, use `<auraStorage:init>` in the `auraPreInitBlock` attribute of your application’s template. For example:


```nolang
<aura:component isTemplate="true" extends="aura:template">
    <aura:set attribute="auraPreInitBlock">
        <auraStorage:init
          name="actions"
          persistent="false"
          secure="true"
          maxSize="1024"
          defaultExpiration="900"
          defaultAutoRefreshInterval="30" />
    </aura:set>
</aura:component>
```

## `name`

The storage name must be `actions`. Storable actions are the only currently supported type of storage.

## `persistent`

Set to `true` to preserve cached data between user sessions in the browser.

## `secure`

Set to `true` to encrypt cached data.

## `maxsize`

The maximum size in KB of the storage.

## `defaultExpiration`

The duration in seconds that an entry is retained in storage.

## `defaultAutoRefreshInterval`

The duration in seconds before an entry is refreshed in storage.

Storable actions use the Storage Service. The Storage Service supports multiple implementations of storage and selects an adapter at runtime based on browser support and specified characteristics of persistence and security.

**See Also**  


-   [Storage Service Adapters](https://developer.salesforce.com/docs/platform/aura-platform/storage/storage-adapters.md)

