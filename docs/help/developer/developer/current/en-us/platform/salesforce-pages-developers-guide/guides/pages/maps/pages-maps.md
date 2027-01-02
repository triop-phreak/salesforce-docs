---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a86fae6ae6db7e9035dde200ae5dd318aac7b29d8fd713a8ef8326ed5b82da27
title: Creating Maps with Visualforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/maps/pages-maps.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-maps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a90242513eed07ab5e96add2338653e2424411be713f15f8a402d0690a7d64c4
products:
  - Salesforce Platform
---

# Creating Maps with Visualforce

Maps communicate information more clearly than mere location data. Visualforce mapping components make it simple to create maps that use third-party mapping services. Visualforce maps are interactive, JavaScript-based maps, complete with zooming, panning, and markers based on your Salesforce or other data. Create standalone map pages, maps that you can insert into page layouts, and even mobile maps for the Salesforce app.

Visualforce provides a set of related mapping components. The `<apex:map>` component defines the map canvas, including size, type, center point, and initial zoom level. The `<apex:mapMarker>` child component defines the markers to place on the map by address or geolocation (latitude and longitude). You can use the `<apex:mapInfoWindow>` component to add customizable information panels that appear when a marker is clicked or tapped.

**note:** Visualforce mapping components aren’t available in Developer Edition organizations.

Maps that you define in Visualforce markup generate JavaScript code to render onto the page. This JavaScript connects to a mapping service and builds the map by fetching map tiles and placing markers. If your items to be mapped don’t have a latitude and longitude, Visualforce maps can geocode their addresses. After the map renders, your users can interact with the map by panning and zooming, just like they’re used to with other map sites. The effect is as if you wrote your own custom JavaScript to interact with a third-party mapping service, but without actually needing to write it. You define the map in Visualforce and get the mapping JavaScript for free.

**important:** Visualforce mapping components add JavaScript to your page, and use third-party JavaScript code to draw the map.

-   JavaScript added by Visualforce uses industry-standard best practices to avoid conflicts with other JavaScript executing on the same page. If your own JavaScript doesn’t also use best practices, it could conflict with the mapping code.
-   Addresses that need geocoding—that is, locations that don’t include values for latitude and longitude—are sent to a third-party service for geocoding. These addresses aren’t associated with your organization, and no other data is sent other than what you provide in your Visualforce markup. However, if your organization requires strict control of data shared outside of Salesforce, don’t use the geocoding feature of Visualforce maps.

-   **[Creating Basic Maps](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-maps-basic.md)**  


    A basic map without markers requires only an `<apex:map>` component. This component defines the map’s basic canvas, including its dimensions, location, and initial zoom level.

-   **[Adding Location Markers to a Map](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-maps-markers.md)**  


    You can add markers to a map to represent specific locations using the `<apex:mapMarker>` component. You can include text that displays when a pointer hovers over the marker.

-   **[Using Custom Marker Icons](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-maps-markers-custom.md)**  


    The Visualforce map marker icon is functional but plain. To differentiate markers and add detail or style to your maps, use custom map marker icons.

-   **[Adding Info Windows to Markers](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-maps-info-windows.md)**  


    Info windows allow you to show extra details on a map. Info windows appear when a user clicks or taps the marker.

-   **[Example of Building Map Data in Apex](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-maps-example.md)**  


    Construct your location data in Apex to perform a custom query, search for nearby locations, filter or transform results, or when you can’t use the results returned by a Visualforce standard controller.


