---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2907103cd7ea81bdba34f2da0180d9fb30c31081f762a3f60b70ff47e8e01ce2
title: startWatchingPosition(options, callback)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/locationservice/reference-lightning-locationservice-startwatchingposition.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-startwatchingposition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a4268da2f7978b222a3bb900de4e5230e23ee50f7fcecc8b46e13ec2d1e70be
products:
  - Salesforce Platform
---
# `startWatchingPosition(options, callback)`

Subscribes to asynchronous location updates for the mobile device.

**note:** This function will be retired in a future release. From feedback, we’ve determined that the limitations of the API render it unsuitable for many customer use cases. Additional Android and iOS platform constraints require us to fully reevaluate our approach. We’re exploring the possibility of replacing this API in a future release.

## Syntax

```javascript
import { getLocationService } from 'lightning/mobileCapabilities';
startWatchingPosition(
  options: LocationServiceOptions,
  callback: (location: Location, error: LocationServiceFailure) => void
): number;
```

## Parameters

- `options`—(Required) A [`LocationServiceOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-data-types.md) object to configure the location request.
- `callback`—(Required) A function to handle location update responses.

## Returns

An integer identifier for the location subscription, which you can use to end the subscription when you want to stop receiving location updates.

## Usage

This function creates a subscription to significant location updates, where “significant” is determined by the operating system. See usage notes below.

**important:** Receiving location updates with `startWatchingPosition()` is suitable for components that remain on the screen while receiving updates. If the user puts the mobile app into the background, location tracking can, and likely will, stop shortly afterward. If the user navigates away from the page, but remains in the mobile app, your component can continue to receive location updates, but can also be deallocated by the framework.

In other words, while the user remains on the same page, position tracking works as expected. If the user leaves the page or the app, the behavior is undefined.

```javascript
myLocationWatchId = 0;
async startTracking() {
  let locationService = getLocationService();
  this.myLocationWatchId = await locationService.
    startWatchingPosition({ enableHighAccuracy:false }, (result, error) => {

      // Check for error first
      if(error) {
        console.error(error);
        this.stopTracking();
      }
      else {
        this.myLocation = result.coords;

        // Do something with the updated location
        // Refresh a map, upsert a record, or whatever
        // needs to happen when a location change occurs
      }
    });
}
```

Your callback function will be called initially to provide the current location, similar to [`getCurrentPosition()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-getcurrentposition.md). After that, it’s called whenever there’s a significant location change.

- Retain the `watchId` for use in a [`stopWatchingPosition()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-stopwatchingposition.md) call when you’re ready to stop receiving updates.
- Your callback function receives a [`Location`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-data-types.md) object, or a [`LocationServiceFailure`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-data-types.md) if there’s an error.
- There’s no specific timing for receiving position updates via your callback function. They happen when the underlying operating system location feature detects a significant change, where “significant” is influenced by a number of external factors, such as the accuracy you requested, reliability of the underlying location hardware, velocity or rate of change, and so on.
- Creating a location subscription with `startWatchingPosition()` allocates resources that aren’t released automatically. Call `stopWatchingPosition()` to release those resources when appropriate. Failing to release resources can (eventually) result in errors, such as your app being terminated by the operating system.

**See Also**

- [stopWatchingPosition(watchId)](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-stopwatchingposition.md)
- [LocationService Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-data-types.md)
