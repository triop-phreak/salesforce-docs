---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ca8c5bfdca7a1a519e3d00fa032aba8bfa8a7cc29621f79aa7ec4d8e8708813
title: notifyRecordUpdateAvailable(recordIds)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-notify-record-update.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-notify-record-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f65a647f625f0f38d4bcc8cf58a1fb6359f19e575d4ad138e4d5dc28ca59abfe
products:
  - Salesforce Platform
---
# `notifyRecordUpdateAvailable(recordIds)`

Informs Lightning Data Service that record data has changed so that Lightning Data Service can take the appropriate actions to keep wire adapters updated with the latest record data. Call this function to notify Lightning Data Service that a record has changed outside its mechanisms, such as via imperative Apex or by calling User Interface API via a third-party framework. This function supersedes `getRecordNotifyChange(recordIds)`.

## Syntax

```javascript
import { notifyRecordUpdateAvailable } from 'lightning/uiRecordApi';

notifyRecordUpdateAvailable(items: Array<{recordId: string}>)
```

## Parameters

| Parameter Name | Type   | Description                                                                                                                                                                                         | Required?                               |
| -------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `items`        | Object | An array of objects with an object shape of `{ recordId: string }`. The record ID can be either 15 or 18 characters long, and it must be from a [supported object](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.md). | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

A Promise object that is resolved when Lightning Data Service has completed its processing. Updated information is sent to all affected wire adapters before the Promise is resolved. Use the Promise to determine when Lightning Data Service has completed its processing. The resolved value of the Promise is void.

## Usage

Calling `notifyRecordUpdateAvailable(recordIds)` signals that the data for the provided _recordIds_ has changed, so that the Lightning Data Service cache and wires can be updated.

**note:** Unlike [getRecordNotifyChange(recordIds) (Deprecated)](https://developer.salesforce.com/docs/platform/lwc/guide/reference-get-record-notify.md), `notifyRecordUpdateAvailable(recordIds)` considers the record data wired by all instantiated components. For every wire that uses record data from one of the supplied _recordIds_, Lightning Data Service obtains fresh data for the wire and re-emits updated values to the wire if the data has changed. Values are not re-emitted to wires whose data has not changed, per the usual semantics of `@wire`.

This example calls `notifyRecordUpdateAvailable()` after the record is updated via calling an Apex method imperatively.

```javascript
import { LightningElement, wire } from 'lwc';
import { getRecord, notifyRecordUpdateAvailable } from 'lightning/uiRecordApi';
import apexUpdateRecord from '@salesforce/apex/Controller.apexUpdateRecord';

export default class Example extends LightningElement {
  @api recordId;

  // Wire a record
  @wire(getRecord, { recordId: '$recordId', fields: ... })
  record;

  async handler() {
    // Do something before the record is updated
    showSpinner();

    // Update the record via Apex
    await apexUpdateRecord(this.recordId);

    // Notify LDS that you've changed the record outside its mechanisms
    // Await the Promise object returned by notifyRecordUpdateAvailable()
    await notifyRecordUpdateAvailable([{recordId: this.recordId}]);
    hideSpinner();
  }
}
```

To ensure that `notifyRecordUpdateAvailable()` is called after the record update via Apex, use the `async`/`await` pattern or a Promise chain.

**note:** If you’re using an `@wire` to get record data via an Apex method, simply call [`refreshApex()`](https://developer.salesforce.com/docs/platform/lwc/apex/apex.md), which uses the configuration bound to the `@wire` to get the data and update the cache.

`notifyRecordUpdateAvailable()` signals to LDS that some records are stale and refreshes those records that are in the LDS cache.


**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has an [ldsNotifyRecordUpdateAvailable](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/ldsNotifyRecordUpdateAvailable) component that demonstrates `notifyRecordUpdateAvailable` usage .

**See Also**

- [Display Data in a Table with Inline Editing](https://developer.salesforce.com/docs/platform/lwc/data/data-table-inline-edit.md)
