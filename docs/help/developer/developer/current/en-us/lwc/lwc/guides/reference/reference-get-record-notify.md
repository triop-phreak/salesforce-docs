---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb974c1d32a650ba3b52f6e90ccfb1d592cd16bb1431146fce86bc891f1c0771
title: getRecordNotifyChange(recordIds) (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-get-record-notify.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-record-notify.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69d23f3d4c96aed92aa455e62d9d91f430ddcd00cbfbbb4487cdefb491741e17
products:
  - Salesforce Platform
---
# `getRecordNotifyChange(recordIds)` (Deprecated)

Deprecated. Use `notifyRecordUpdateAvailable(recordIds)` instead. `getRecordNotifyChange(recordIds)` fetches record updates for the specified record IDs and refreshes the Lightning Data Service cache, providing your wire adapters with the latest record data. `getRecordNotifyChange(recordIds)` isn’t suitable for use with multiple adapters that return data of the same type.

**note:** `getRecordNotifyChange(recordIds)` is deprecated. We recommend that you use [notifyRecordUpdateAvailable(recordIds)](https://developer.salesforce.com/docs/platform/lwc/guide/reference-notify-record-update.md) instead.

## Syntax

```javascript
import { getRecordNotifyChange } from 'lightning/uiRecordApi';

getRecordNotifyChange(items: Array<{recordId: string}>)
```

## Parameters

- `items`—(Required) An array of objects with an object shape of `{ recordId: string }`. The record ID can be either 15 or 18 characters long, and it must be from a [supported object](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.md).

## Returns

The return type is `void`.

## Usage

**note:** To notify Lightning Data Service that a record has changed outside its mechanisms, such as via imperative Apex or by calling User Interface API via a third-party framework, use [notifyRecordUpdateAvailable(recordIds)](https://developer.salesforce.com/docs/platform/lwc/guide/reference-notify-record-update.md) instead.

Calling `getRecordNotifyChange(recordIds)` signals that the data for the provided _recordIds_ has changed, so that the Lightning Data Service cache and wires can be updated as needed.

**note:** If you’re using an `@wire` to get record data via an Apex method, simply call [`refreshApex()`](https://developer.salesforce.com/docs/platform/lwc/apex/apex.md), which uses the configuration bound to the `@wire` to get the data and update the cache.

**See Also**

- [MDN web docs: `async` function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
- [Supported JavaScript](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-supported-javascript.md)
