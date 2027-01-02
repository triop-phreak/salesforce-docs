---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e6f7cf8faa17b8a0cec340b54cd859723f62960a4c6c87592a35a9ebd9ce8cc
title: Use the GeofencingService API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/geofencingservice/use-geofencingservice-in-a-lightning-component.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-geofencingservice-in-a-lightning-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce14cdfc202c1e303f404ec48b63a0fffbcdf806e58b2b7eb1b8b978c87526f4
products:
  - Mobile App
---

# Use the GeofencingService API

To develop a Lightning web component with location-based features for creating and monitoring geofences, use the GeofencingService API.

1.  Import GeofencingService to make the GeofencingService API functions available to your code.
2.  Test to make sure GeofencingService is available before you call geofencing functions.
3.  Use the geofencing functions to get the current location and to define regions of interest.

## Add GeofencingService to a Lightning Web Component

In your component’s JavaScript file, import GeofencingService using the standard JavaScript `import` statement. Specifically, import the `getGeofencingService()` factory function from the `lightning/mobileCapabilities` module, like so:

```javascript
import { getGeofencingService } from "lightning/mobileCapabilities";
```

After it’s imported into your component, use the factory function to get an instance of GeofencingService. With your GeofencingService instance, use the utility functions and constants to verify availability. Then use the geofencing function to create location arrival or departure notifications for geographic regions.

## Test GeofencingService Availability

GeofencingService depends on physical device hardware and platform features. A component that uses GeofencingService renders without errors on a desktop computer or in a mobile browser, but geofencing functions fail. To avoid these errors, test whether GeofencingService functionality is available before you use it.

```javascript
handleClickAddGeofencingRegion(event) {
    const myGeofencingService = getGeofencingService();
    if(myGeofencingService.isAvailable()) {
        // Perform geofencing operations
    }
    else {
        // GeofencingService not available
        // Not running on hardware with location APIs, etc.
        // Handle with message, error, beep, and so on
    }
}

```

## Start Monitoring a Geofence Region

Use the `StartMonitoringGeofence()` function to start monitoring a geofence region. Then, handle the outcome in whatever manner you wish.

```javascript
sftowerEntry = {
    latitude: 37.7899,
    longitude: -122.3969,
    radius: 50,
    notifyOnEntry: true,
    message: “Welcome to Salesforce Tower”,
    triggerOnce: false
}

addGeofence() {
    // …
    if(myGeofencingService.isAvailable()) {
        // Perform geofencing operations
        myGeofencingService.startMonitoringGeofence(this.sftowerEntry)
             .then((id) => {
                 console.log(`ID for geofence SF Tower Entry created: ${id}`);
             })
             .catch((error) => {
                 console.log(error);
             });
    }
}

```

## Stop and Remove All Monitored Geofence Regions

Use the `StopMonitoringAllGeofences()` function to stop monitoring all geofence regions. Callback is called when the monitoring stops for all geofence regions, or with an error if the monitoring fails to stop.

```javascript
handleClickRemoveGeofencingRegion(geofenceRegionId) {
    // …
    if(myGeofencingService.isAvailable()) {
        // Perform geofencing operations
        myGeofencingService.stopMonitoringGeofence(geofenceRegionId)
             .then(() => {
                 console.log(`Success`);
             })
             .catch((error) => {
                 console.log(error);
             });
    }
}

```

## Stop and Remove A Specific Monitored Geofence Region

Use the `StopMonitoringAllGeofences()` function to stop monitoring all geofence regions. Callback is called when the monitoring stops for a geofence region, or with an error if the monitoring fails to stop.

```javascript
handleClickRemoveGeofencingRegion(geofenceRegionId) {
    // …
    if(myGeofencingService.isAvailable()) {
        // Perform geofencing operations
        myGeofencingService.stopMonitoringGeofence(geofenceRegionId)
             .then(() => {
                 console.log(`Success`);
             })
             .catch((error) => {
                 console.log(error);
             });
    }
}

```

## Get the IDs of Active Geofences

Use the `getMonitoredGeofences()` function to get the IDs of active geofence regions. Provide a callback function to handle all IDs of geofences being monitored, or with an error if the query fails.

```javascript
handleClickGetAllGeofenceIDs() {
    // …
    if(myGeofencingService.isAvailable()) {
        // Perform geofencing operations
        myGeofencingService.getMonitoredGeofences()
             .then((results) => {
                   const activeGeofences = JSON.parse(JSON.stringify(results));
                   const msg = `Number of geofences: + ${activeGeofences.length}`;
                 console.log(msg);
             })
             .catch((error) => {
                 console.log(error);
             });
    }
}

```

**See Also**

- [_Lightning Web Components Developer Guide:_ GeofencingService API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-geofencingservice.html)
- [GeofencingService Example](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-geofencingservice-example.md)
