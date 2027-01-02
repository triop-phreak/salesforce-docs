---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ed95d0141de8bf4a5a3c6a9781284bd8358c574d94fe6db48cd8d48db4d5305
title: Use the LocationService API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/locationservice/use-locationservice-in-a-lightning-component.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-locationservice-in-a-lightning-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f87c4ab7be671272f2ae120206aa25f9eae772506b23ed25a8c6320fb2f4226
products:
  - Mobile App
---

# Use the LocationService API

To develop a Lightning web component with location-based features, use the LocationService API to determine the current location.

1.  Import LocationService into your component definition to make the LocationService API functions available to your code.
2.  Test to make sure LocationService is available before you call location functions.
3.  Use the location functions to get the current location, or to request location change updates.

## Add LocationService to a Lightning Web Component

In your component’s JavaScript file, import LocationService using the standard JavaScript `import` statement. Specifically, import the [`getLocationService()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-factory.html) factory function from the `lightning/mobileCapabilities` module, like so:

```javascript
import { getLocationService } from "lightning/mobileCapabilities";
```

After it’s imported into your component, use the factory function to get an instance of LocationService. With your LocationService instance, use the [`isAvailable()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-isavailable.html) utility function to verify availability. Use the location calculation functions to get the current location, or to configure and receive location change updates.

## Test LocationService Availability

LocationService depends on physical device hardware and platform features. A component that uses LocationService renders without errors on a desktop computer or in a mobile browser, but location functions fail. To avoid these errors, check if LocationService functionality is available before you use it.

```javascript
handleGetCurrentLocationClick(event) {
    const myLocationService = getLocationService();
    if(myLocationService.isAvailable()) {
        // Perform geolocation operations
    }
    else {
        // LocationService not available
        // Not running in an app with GPS, location APIs, etc.
        // Handle with message, error, beep, and so on
    }
}

```

## Determine Current Location

Determining the current location is a simple function call. While the call is asynchronous, and must be handled as a JavaScript Promise, it’s a “one and done” call that allocates and releases resources automatically.

```javascript
myLocationService.getCurrentPosition({ enableHighAccuracy: true }).
    then((result) => {
        this.myLocation = result.coords;
        // Do something with the location here
        // Display a map, look up an address, save to a record
        // 🎵 It's your thing, do what you wanna do 🎵
    }).
    catch((error) => {
        // Handle any errors here
        console.error(error);
    });
}

```

See [`getCurrentPosition(options)`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-getcurrentposition.html) for more details for configuration, results format, and error handling.

## Request Location Change Updates

To receive updates when a device’s location changes significantly, subscribe to location updates with the`startWatchingPosition()` function. Provide a callback function to handle position updates when they happen.

```javascript
myLocationWatchId = 0;
async startTracking() {
    let locationService = getLocationService();
    this.myLocationWatchId = await locationService.
        startWatchingPosition({ enableHighAccuracy:true }, (result, error) => {

        // Check for error first
        if(error) {
            console.error(error);
            this.stopTracking();
        }
        else {
            this.myLocation = result.coords;

            // Now do your thing with the updated location
            // Refresh a map, upsert a record, or whatever
        }
    });
}

```

See [`startWatchingPosition(options, callback)`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-startwatchingposition.html) for additional usage details, including important resource allocation notes. See [`stopWatchingPosition(watchId)`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-stopwatchingposition.html) for an example `stopTracking()` function.

**See Also**

- [_Lightning Web Components Developer Guide:_ LocationService API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice.html)
- [LocationService Example](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-locationservice-example.md)
