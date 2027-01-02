---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dc97c5e0a1befd4146aa0fc97b6aaa801cda2d4440e2b872c4c1447103372c4
title: startMonitoringGeofence()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/geofencingservice/reference-lightning-geofencingservice-start-monitoring.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-geofencingservice-start-monitoring.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 628645b68fbf91beccd4dc96425448e3e624ab314e760cdf2d8e0a888c94a60c
products:
  - Salesforce Platform
---
# startMonitoringGeofence()

Start monitoring a geofence region.

## Syntax

```js
import { getGeofencingService } from 'lightning/mobileCapabilities';
startMonitoringGeofence(
    geofence: Geofence
): Promise<string>;
```


## Parameters

- `geofence`—(Required) A `Geofence` object to monitor.

## Returns

A Promise object that resolves as a string value. The value is a unique ID that’s assigned to the monitored geofence. If there’s an error, a rejected promise returns the error type of `GeofenceServiceFailure`.

## Usage

Use this function to start monitoring of a geofence. 

```js
myGeofenceService.startMonitoringGeofence(geofence)
   .then((id) => {
       const msg = `ID for geofence created: ${id}`;
       console.log(msg);
   })
   .catch((error) => {
       const msg = `Failed to start monitoring:${JSON.stringify(error)}`; 
       console.log(msg);
   });
```
Your callback function is called to return the ID of the geofence that’s been created. To stop monitoring the geofence in the future, retain the geofence ID. 