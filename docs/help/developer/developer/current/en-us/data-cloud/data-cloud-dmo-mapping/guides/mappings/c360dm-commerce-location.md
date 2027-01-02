---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ebc309750f9675d76deeaf4b42a31e96fcc583e90e9ecec5358af7383a01ab9
title: "Commerce: Location Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-location.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc3ac9fa8eef17f83893f653389b0d1a54366b8633ac3aa066d0c291b49bee04
products:
  - Data 360
---
# Commerce: Location Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Location data is the location that fulfills orders, such as a warehouse or a retail store.

## DLO to DMO Mapping

These data mappings relate to the Location object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field             | DLO Field Data Type | DMO      | DMO Field             |
| --------------------- | ------------------- | -------- | --------------------- |
| Id                    | ID                  | Location | id                    |
| LocationType          | picklist            | Location | LocationTypeId        |
| Latitude              | double              | Location | GeoLatitude           |
| Longitude             | double              | Location | GeoLongitude          |
| ParentLocationId      | reference           | Location | ParentLocationId      |
| PossessionDate        | date                | Location | PossessionDate        |
| ConstructionStartDate | date                | Location | ConstructionStartDate |
| ConstructionEndDate   | date                | Location | ConstructionEndDate   |
| OpenDate              | date                | Location |                       |
| CloseDate             | date                | Location | CloseDate             |
| RemodelStartDate      | date                | Location | RemodelStartDate      |
| RemodelEndDate        | date                | Location | RemodelEndDate        |
| AddressId             | reference           | Location | VisitorAddressId      |
