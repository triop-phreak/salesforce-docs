---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f9710013b99b44ad829e8fc6eba32da07d5ab62ca28ca46f59fac6fe80db242
title: stopMonitoringAllGeofences()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/geofencingservice/reference-lightning-geofencingservice-stop-monitoring-all.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-geofencingservice-stop-monitoring-all.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c07b1e932b614248b2ee64c13dbd00c7ea37fdeccd8a7c843fcda20c924c1409
products:
  - Salesforce Platform
---
# stopMonitoringAllGeofences()

Stop monitoring all geofences.

## Syntax

```js
import { getGeofencingService } from 'lightning/mobileCapabilities';
stopMonitoringAllGeofences(): Promise<void>;
```

## Parameters
None.

## Returns

A Promise object that resolves as void. If there’s an error, a rejected promise returns the error type of `GeofenceServiceFailure`.

## Usage
This function stops the monitoring of all geofences. 

```js
myGeofenceService.stopMonitoringAllGeofences()
    .then(() => {
        const msg = `Successfully stopped monitoring all geofences.`;
        console.log(msg);
    })
    .catch((error) => {
        const msg = `Failed to stop monitoring:${JSON.stringify(error)}`;
        console.log(msg);
    });

```
