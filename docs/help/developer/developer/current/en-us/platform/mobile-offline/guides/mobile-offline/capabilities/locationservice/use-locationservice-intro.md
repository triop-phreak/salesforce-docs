---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8640ac9a102a9f62176074de3da2f031f76c561d75d9d8640c58062f5a6e9dc2
title: LocationService User Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/locationservice/use-locationservice-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-locationservice-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aafade43eaec7f742f362195943d8d2f2c4f48023ca37beb3adc307fa53b7cfd
products:
  - Mobile App
---

# LocationService User Experience

Your component can deliver any user experience you desire. There are a number of common location-based features where LocationService might be suitable.

Here are a few examples of common location-based features:

- Display a user’s current location on a map
- Get the user’s current location when they perform an action in your app
- Provide directional guidance for travel between the current location and another location
- Calculate travel time from the current location to another
- Perform an action when a user approaches a destination
- Perform an action when a user moves a significant distance

In these examples, LocationService is usually only a part of the complete solution. Map display, route and travel time calculations, and so on are other parts that you need to implement yourself.

If your feature is a straightforward, map-based page, you can use LocationService position information along with the [`lightning-map` base component](https://developer.salesforce.com/docs/component-library/bundle/lightning-map/documentation). For more complex solutions, such as those requiring routing directions, you might need to integrate with other tools or services.
