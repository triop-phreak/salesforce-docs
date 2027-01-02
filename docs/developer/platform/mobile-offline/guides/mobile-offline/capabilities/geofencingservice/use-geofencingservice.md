---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd3e8bd7386a4a9c3628149cc987e82abbb1efea92c430b26435362cab6f81a2
title: Monitor Geofence Regions on a Mobile Device
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/geofencingservice/use-geofencingservice.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-geofencingservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffaeaa90bd0962896a8643bb2543878ffb58c89c47f39e21f40e442a4ab44015
products:
  - Mobile App
---

# Monitor Geofence Regions on a Mobile Device

A Lightning web component can use a mobile device’s location features to determine a user’s current location to the user’s proximity to areas that may be of interest, or to perform location-related tasks. The longitude, latitude, and radius define a geofence around the regions of interest.

Geofence location is determined locally on the mobile device, and doesn’t need a network connection. However, GeofencingService does require a GPS signal from the device. For Android devices, Google Location Accuracy must be enabled in the system settings. GeofencingService does require access to platform-specific APIs that are available only within compatible Salesforce mobile apps.

**important:** GeofencingService does not and cannot function when running in a web browser, whether on a desktop or mobile device.

- **[GeofencingService User Experience](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-geofencingservice-intro.md)**


    Your component can deliver any user experience you desire. There are a number of geofencing-based features where GeofencingService might be suitable.

- **[Use the GeofencingService API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-geofencingservice-in-a-lightning-component.md)**


    To develop a Lightning web component with location-based features for creating and monitoring geofences, use the GeofencingService API.

- **[GeofencingService Example](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-geofencingservice-example.md)**


    Here’s a basic example of a Lightning web component that uses GeofencingService to monitor when a user arrives at or departs from a geographic region.

- **[Compatibility and Requirements](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-geofencingservice-compatibility.md)**


    GeofencingService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when GeofencingService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

- **[Considerations and Limitations](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-geofencingservice-considerations.md)**


    Consider these guidelines and limitations when developing features that use the GeofencingService API.

**See Also**

- [_Lightning Web Components Developer Guide:_ GeofencingService API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-geofencingservice.html)
