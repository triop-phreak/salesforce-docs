---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58ab617b9b1ec53ccebdd39ef20e5753d12b5244c2f74a142deacb84dc7a6e8e
title: Location Basics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/locationservice/use-locationservice-location-basics.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-locationservice-location-basics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6119ee3c348ded0cf837f8b8824c2b76549e673fa7f2b091b222c26913d7a07a
products:
  - Mobile App
---

# Location Basics

On the surface, the concept of location is a simple one. Where am I? Where is Salesforce Tower? How do I get to Salesforce Tower from where I am right now? These are all location-based features, and we’ve been using them on mobile devices for many years. As a developer, the concept of location can be more complex.

Location itself can be reduced to basic X,Y coordinates: a latitude and longitude, also known as a geolocation. For example, `{37.7898007,-122.3991439}` (the location of Salesforce HQ). But knowing the coordinates of Salesforce Tower doesn’t show you where it is on a map, or tell you where you are in relation to it, or how to get there. These are location-based features, but simple location is not enough to build them. It also requires map rendering, geocoding of street addresses, and route calculation, among other things.

LocationService is a simple API, with features inspired by the similar [Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API) available in web browsers. It provides a straightforward mechanism for getting the current geolocation of the physical device on which it runs. That’s it. For basic map display, combine LocationService with the [`lightning-map`](https://developer.salesforce.com/docs/component-library/bundle/lightning-map/documentation) component. For more complex mapping solutions, consider adding third-party libraries and services, such as Google Maps or Leaflet.
