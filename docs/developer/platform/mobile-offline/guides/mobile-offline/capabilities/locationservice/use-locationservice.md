---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76565192d492f2875c129fdef1af7558c6b916126618c342be8160cd52f625ac
title: Use Location on a Mobile Device
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/locationservice/use-locationservice.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-locationservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 935eba5635af68e9e7f46a11511878bd85a5c988d7eb1682dd43162f492ed16a
products:
  - Mobile App
---

# Use Location on a Mobile Device

A Lightning web component can use a mobile device’s location features to determine the current location of the device and, by association, the person who is holding it. You can access the device’s current location at a moment in time, or you can subscribe to location changes, and receive updates to the device’s location when it changes significantly.

Location is determined locally on the mobile device, and doesn’t need a network connection. LocationService does require access to platform-specific APIs that are available only within compatible Salesforce mobile apps.

**important:** LocationService does not and cannot function when running in a web browser, whether running on a desktop or mobile device.

LocationService provides coordinate data only: latitude, longitude, altitude, and some motion details. It doesn’t include derived data, such as a physical address or map detail. If you’re using the location information to, for example, show a position on a map, you might need a network connection to receive map data, such as map tiles, and so on.

- **[LocationService User Experience](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-locationservice-intro.md)**


    Your component can deliver any user experience you desire. There are a number of common location-based features where LocationService might be suitable.

- **[Location Basics](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-locationservice-location-basics.md)**


    On the surface, the concept of location is a simple one. Where am I? Where is Salesforce Tower? How do I get to Salesforce Tower from where I am right now? These are all location-based features, and we’ve been using them on mobile devices for many years. As a developer, the concept of location can be more complex.

- **[Use the LocationService API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-locationservice-in-a-lightning-component.md)**


    To develop a Lightning web component with location-based features, use the LocationService API to determine the current location.

- **[LocationService Example](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-locationservice-example.md)**


    Here’s a basic example of a Lightning web component that gets the user’s current location and displays it on a map.

- **[Compatibility and Requirements](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-locationservice-compatibility.md)**


    LocationService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. LocationService **requires** access to device hardware and device platform APIs. This access is only available when LocationService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

- **[Considerations and Limitations](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-locationservice-considerations.md)**


    Keep the following in mind when developing features that use the LocationService API.

**See Also**

- [_Lightning Web Components Developer Guide:_ LocationService API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice.html)
