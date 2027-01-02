---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0dd0d0fc1addeee08e72a634a84471af7037177132cc8c7eb93dbe6145635cd
title: unregisterRefreshHandler()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/refreshview/reference-lightning-refreshview-unregisterrefreshhandler.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshview-unregisterrefreshhandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: daf6e1149ba5a4bd4ca4851028ca7697ca6e7f41f63415943e3a8e788a369d06
products:
  - Salesforce Platform
---
# `unregisterRefreshHandler()`

Removes a component’s refresh handler method from the refresh process.

## Syntax

```typescript
import { LightningElement, wire } from "lwc";
import { unregisterRefreshHandler } from "lightning/refresh";

export function unregisterRefreshHandler(refreshID);
```

## Parameters

`refreshID`—(Required) A numeric `refreshNode.handle` value that uniquely identifies the node of this component on the refresh tree. You obtain the `refreshNode.handle` value when you call [`registerRefreshHandler()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshview-registerrefreshhandler.md).

## Returns

None.

## Usage

Use the `unregisterRefreshHandler()` method to remove a refresh handler's registration from the refresh tree. Child contexts are temporarily retained to ensure that they are refreshed, in case unregistration takes place mid-refresh.

You must unregister your component’s handler callback methods in `disconnectedCallback()`.

```javascript
import { unregisterRefreshHandler } from 'lightning/refresh';

disconnectedCallback() {
  unregisterRefreshHandler(this.refreshHandlerID);
}

```

**See Also**

- [Use RefreshView API](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-api.md)
- [RefreshView API Example](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-example.md)
