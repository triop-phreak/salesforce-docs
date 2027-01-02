---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6d15c1e21e4564284dcf05c8206e02dccc3f061a56a641402ef63c6863a6a02
title: getMonitoredGeofences
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/geofencingservice/reference-lightning-geofencingservice-get-monitored-ids.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-geofencingservice-get-monitored-ids.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0201aaad597aae00e0f7e09e28de89a4f5e98f3b93db958cc2531e416ae6b220
products:
  - Salesforce Platform
---
# getMonitoredGeofences

Get all IDs of monitored geofences.

## Syntax

```js
import { getGeofencingService } from 'lightning/mobileCapabilities';
getMonitoredGeofences: Promise<[string]>;
```

## Parameters

None.

## Returns

A Promise object that resolves as an array of string values. The values are unique IDs assigned to monitored geofences. If there’s an error, a rejected promise returns the error type of `GeofenceServiceFailure`.

## Usage

This function calls all the IDs of monitored geofences.

```js
myGeofenceService
  .getMonitoredGeofences()
  .then((results) => {
    const activeGeofences = JSON.parse(JSON.stringify(results, undefined, 2));
    const msg = `Number of geofences: ${activeGeofences.length}`;
    console.log(msg);
  })
  .catch((error) => {
    const msg = `Failed to get current geofences:${JSON.stringify(error)}`;
    console.log(msg);
  });
```
