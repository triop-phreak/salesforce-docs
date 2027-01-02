---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd22653d4d4974fe1e5c04c67325e6eb7a44e42e45b9e50b324a74e2375f2971
title: Salesforce Maps Apex Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/maps-dev-guide/guides/maps/maps-apex-overview.md
canonical_url: https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2f7df0bc6684bfd9f67f68d1227333449f594b2d44ace155273adef0a605349
products:
  - Salesforce Maps
---

# Salesforce Maps Apex Methods

Apex is a typed, object-oriented programming language that allows developers to execute flow and transaction control statements on the Salesforce Platform server, in conjunction with calls to the API. Use the sample code in this Apex method documentation as a starting point for your Salesforce Maps implementation.

-   **[Assign Records to Owners Using an Assignment Plan](https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-assignrecords.md)**  


    The `AssignRecords()` Apex method assigns records to users automatically using rules specified in an assignment plan. For example, suppose that you use a web-to-lead generation form to generate inbound leads in Salesforce. You use the `AssignRecords()` method to assign those leads to sales reps as soon as the lead records are created, reducing the time for sales reps to contact leads.

-   **[Create a Route](https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-createroute.md)**  


    The `CreateRoute()` Apex method creates a record that includes a list of waypoints that reps access in Salesforce Maps. The record doesn't include a route between waypoints.

-   **[Create Routes for Specific Users](https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-startadvoptimizationusers.md)**  


    The `StartAdvancedOptimizationForUsers()` Apex method creates routes for users assigned to any active Salesforce Maps Advanced visit plan. Use this method to leverage Salesforce Maps Advanced visit planning from your custom workflow or app, such as a retail execution app. By using Apex, you can generate routes for reps automatically without having to make field reps click through the UI to manually generate routes.

-   **[Create Routes from Visit Plan](https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-startadvoptimizationvisit.md)**  


    The `StartAdvancedOptimizationForVisitPlan()` Apex method creates routes for all users assigned to a Salesforce Maps Advanced visit plan. Use this method to leverage Salesforce Maps Advanced visit planning from your custom workflow or app, such as a retail execution app. By using Apex, you can generate routes for reps automatically without having to make field reps click through the UI to manually generate routes.

-   **[Get a Route](https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-getroute.md)**  


    The `getRoute()` Apex method returns a route between two or more waypoints for the specified mode of transportation. The travel time depends on the mode of transportation. The route appears in Salesforce Maps for the users who requested the route, such as a delivery truck driver and the admin. This method doesn’t optimize the route. Instead, it finds a route between the waypoints in entered sequence.

-   **[Get the Boundary Information](https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-getboundaryinformation.md)**  


    The `GetBoundaryInformation()` Apex method returns geographical IDs of locations that fit the specified search criteria.

-   **[Get the Distance Matrix](https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-getdistancematrix.md)**  


    The `GetDistanceMatrix()` Apex method takes a set of locations and returns the estimated travel distance in meters and the time in seconds between the locations.

-   **[Get the Geographical Coordinates of an Address](https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-geocode.md)**  


    The `Geocode()` Apex method takes a single address and returns the geographical coordinates and the formatted address.

-   **[Get the Geographical Coordinates of Addresses in Batch](https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-batchgeocode.md)**  


    The `BatchGeocode()` Apex method takes addresses and returns their geographical coordinates and formatted addresses.

-   **[Permanently Delete Datasets and Alignments](https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-docleanup.md)**  


    The `DoCleanup()` Apex method permanently removes, or cleans up, datasets and related alignments that a user already deleted using **Territory Planning Data Sets** or **Territory Planning Alignments** | **Delete** in the UI. Use this method to reduce object size and improve Territory Planning load time and performance.

-   **[Retrieve Data That Salesforce Maps Hosts](https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-gethosteddata.md)**  


    The `GetHostedData()` Apex method retrieves geographical IDs for properties and displays them in Salesforce Maps. We accomplish this retrieval in two requests while using the same method. The first request returns geographical IDs for properties that Salesforce Maps hosts for a specified area and filter criteria. The second request takes these geographical IDs and display parameters, such as legend and popup information, and displays them in Salesforce Maps.

-   **[Retrieve the Geographical Data of Country-Specific Shapes](https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-getboundarygeojson.md)**  


    The `GetBoundaryGeoJSON()` Apex method returns the geographical data, area, and perimeter for a list of geographical IDs.

-   **[Retrieve the Geographical Data of Polygons](https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-getpolygongeometry.md)**  


    The `getPolygonGeometry()` Apex method returns the geometric data, such as the area and perimeter, for the requested geographical shape or custom polygon.

-   **[Retrieve the Territories in Which the Records Reside](https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-pointinpolygon.md)**  


    The `PointInPolygon()` Apex method returns the territory shape in which each record resides. It reads in the geographical coordinates of one or more records and compares each against the surrounding territory shape. If a record falls within multiple territory shapes, PointInPolygon() returns only one matching shape for that record. Review [Considerations for Retrieving Territory Shapes](https://help.salesforce.com/s/articleView?id=004388105&type=1).


