---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85db639d9a81dc0c8c0593c9848c460aeca6cbd60db9f6c69180d22d12882dbc
title: PolygonUtils Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/polygonutils/apex-class-fsl-polygonutils.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-polygonutils.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70196be93a055985b2e7b7004d5e08aa12a9465f4977dcd34dfa5d6e99a7d796
products:
  - Field Service
---

# PolygonUtils Class

Represents the result of using the `getTerritoryIdByPolygons` method to return a service territory record ID using latitude and longitude geolocation values.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Usage

Before calling the `PolygonUtils` class, make sure that you have existing map polygon records that are associated with a service territory.

If **Base service appointment territories on polygons** is enabled, global actions consume this class to populate the Service Territory field on service appointments. When standard FSL Global Actions are not being used, you can use the `getTerritoryIdByPolygons` method to populate the Service Territory lookup field on objects.

If `getTerritoryIdByPolygons` doesn’t find a territory it returns `null`.

For more information, see [Create and Manage Map Polygons](https://help.salesforce.com/articleView?id=pfs_map_polygons.htm).

## PolygonUtils Methods

`PolygonUtils` includes the following static method.

### getTerritoryIdByPolygons(longitude, latitude)

Returns a service territory record ID from longitude and latitude values.

#### Signature

`static Id getTerritoryIdByPolygons(Double longitude, Double latitude)`

#### Parameters

- _longitude_

    - : Type: [Double](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_double.htm#apex_methods_system_id)

      Required. The longitude value of the geolocation to be used to retrieve a service territory record ID via Polygon Classification.

- _latitude_

    - : Type: [Double](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_double.htm#apex_methods_system_id)

      Required. The latitude value of the geolocation to be used to retrieve a service territory record ID via Polygon Classification.

#### Return Value

Type: [Id](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_id.htm#apex_methods_system_id)

#### Usage

This method returns a service territory record ID from longitude and latitude values. If a service appointment’s geolocation matches more than one polygon, the appointment is assigned to either the highest or lowest-level territory in the hierarchy depending on your settings.

#### Example

This example retrieves a service territory record ID using latitude and longitude geolocation fields.

```apex
//fetch Service Appointment record(s)
List<ServiceAppointment> sas = [select id, latitude, longitude from serviceappointment where appointmentnumber = 'SA-3600' limit 1];
If(!sas.isEmpty()){
    //retrieve the service territory record id from the getTerritoryIdByPolygons method using geolocation fields from the first appointment in the list
    Id ServiceTerritoryId = FSL.PolygonUtils.getTerritoryIdByPolygons(double.valueOf(sas[0].longitude),double.valueOf(sas[0].latitude));
    system.debug(ServiceTerritoryId);
}
```

### getAllPolygonsByLatLong(longitude, latitude)

Returns a list of IDs of all matching polygons that include the point with the longitude and latitude values.

#### Signature

`static List getAllPolygonsByLatLong(Double longitude, Double latitude)`

#### Parameters

- _longitude_

    - : Type: [Double](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_double.htm#apex_methods_system_id)

      Required. The longitude value of the geolocation to be used to retrieve a service territory record ID using polygon classification.

- _latitude_

    - : Type: [Double](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_double.htm#apex_methods_system_id)

      Required. The latitude value of the geolocation to be used to retrieve a service territory record ID using polygon classification.

#### Return Value

Type: [List ](https://developer.salesforce.com/docs/atlas.en-us.244.0.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)`<Id>`

#### Usage

This method returns a list of polygon record IDs from longitude and latitude values. The method doesn’t include sharing.

#### Example

This example retrieves a list of relevant polygons that include the point with the longitude and latitude values.

```apex
//fetch Service Appointment record(s)
Double longitude = 32.077213;
Double latitude = 34.792759;
    List<FSL__Polygon__c> relevantPolygons = 
FSL.PolygonUtils.getAllPolygonsByLatLong
(longitude,latitude);
    system.debug(relevantPolygons);
```

