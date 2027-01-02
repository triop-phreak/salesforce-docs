---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25b7028360ab992259d3a382d8b1873063a10b60d5c99408fab1770ce0132eed
title: stopMonitoringGeofence()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/geofencingservice/reference-lightning-geofencingservice-stop-monitoring.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-geofencingservice-stop-monitoring.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87577b9d0c6fd727e18fde29afafc4d75de6f42478da81cb07dae85097923024
products:
  - Salesforce Platform
---
# stopMonitoringGeofence()

Stop monitoring a specific geofence.

## Syntax


```js
import { getGeofencingService } from 'lightning/mobileCapabilities';
stopMonitoringGeofence(
    id: string
): Promise<void>;

```

## Parameters

- `id`—(Required) Unique ID assigned to a specific geofence.

## Returns

A Promise object that resolves as void. If there’s an error, a rejected promise returns the error type of `GeofenceServiceFailure`.

## Usage

Use this function to stop monitoring of a specific geofence.

```js
myGeofenceService.stopMonitoringGeofence(geofenceId)
    .then(() => {
        const msg = `Successfully stopped monitoring geofence for ID:${geofenceId}`;
        console.log(msg);
    })
    .catch((error) => {
        const msg = `Failed to stop monitoring:${JSON.stringify(error)}`;
        console.log(msg);
    });

```
