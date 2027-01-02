---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86162f3c07e6af88e72c2a1befbba7e94199473fd83fe1967a7168fe8afad1e9
title: unregisterRefreshContainer()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/refreshview/reference-lightning-refreshview-unregisterrefreshcontainer.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshview-unregisterrefreshcontainer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97e2d5cb07f1bfb9d886f4346b14c449346b3cd781826923165e1021899704da
products:
  - Salesforce Platform
---
# `unregisterRefreshContainer()`

Stops a container from receiving refresh events.

## Syntax

```typescript
import { LightningElement, wire } from "lwc";
import { unregisterRefreshContainer } from "lightning/refresh";

export function unregisterRefreshContainer(refreshID);
```

## Parameters

`refreshID`—(Required) A numeric `refreshNode.handle` value that uniquely identifies the node of this container on the refresh tree. You obtain the `refreshNode.handle` value when you call [`registerRefreshContainer()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshview-registerrefreshcontainer.md).

## Returns

None.

## Usage

Use the `unregisterRefreshContainer()` method to remove a refresh container’s registration from the refresh tree. Child contexts are temporarily retained to ensure that they are refreshed, in case unregistration takes place mid-refresh.

You must unregister your component’s container callback methods in `disconnectedCallback()`.

```javascript
import { unregisterRefreshContainer } from 'lightning/refresh';

disconnectedCallback() {
  unregisterRefreshContainer(this.refreshContainerID);
}

```

**See Also**

- [Use RefreshView API](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-api.md)
- [RefreshView API Example](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-example.md)
