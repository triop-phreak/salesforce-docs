---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9edfda2ff140568729bd11f45d270741f72e759c31c34dbfeb432d0cfeda9a7
title: Location Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/location/apex-class-system-location.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11ecc26148ad825deaf973d60a53c77ef446a6d2eb793212caacb9f7c52d9077
products:
  - Salesforce Platform
---

# Location Class

Contains methods for accessing the component fields of geolocation compound fields.

## Namespace

[system](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Each of these methods is also equivalent to a read-only property. For each getter method you can access the property using dot notation. For example, `myLocation.getLatitude()` is equivalent to `myLocation.latitude`.

You can’t use dot notation to access compound fields’ subfields directly on the parent field. Instead, assign the parent field to a variable of type `Location`, and then access its components.


```apex

Location loc = myAccount.MyLocation__c;
Double lat = loc.latitude;
```

**important:** “Location” in Salesforce can also refer to the Location standard object. When referencing the Location object in your Apex code, always use `Schema.Location` instead of `Location` to prevent confusion with the standard Location compound field. If referencing both the location object and the Location field in the same snippet, you can differentiate between the two by using `System.Location` for the field and `Schema.Location` for the object.

## Example


```apex
// Select and access the Location field. MyLocation__c is the name of a geolocation field on Account.
Account[] records = [SELECT id, MyLocation__c FROM Account WITH USER_MODE LIMIT 10];
for(Account acct : records) {
   Location loc = acct.MyLocation__c;
   Double lat = loc.latitude;
   Double lon = loc.longitude;
}

// Instantiate new Location objects and compute the distance between them in different ways.
Location loc1 = Location.newInstance(28.635308,77.22496);
Location loc2 = Location.newInstance(37.7749295,-122.4194155);
Double dist = Location.getDistance(loc1, loc2, 'mi');
Double dist2 = loc1.getDistance(loc2, 'mi');
```

-   **[Location Methods](#location-methods)**  


## Location Methods

The following are methods for `Location`.

-   **[getDistance(toLocation, unit)](#getdistancetolocation-unit)**  


    Calculates the distance between this location and the specified location, using an approximation of the haversine formula and the specified unit.

-   **[getDistance(firstLocation, secondLocation, unit)](#getdistancefirstlocation-secondlocation-unit)**  


    Calculates the distance between the two specified locations, using an approximation of the haversine formula and the specified unit.

-   **[getLatitude()](#getlatitude)**  


    Returns the latitude field of this location.

-   **[getLongitude()](#getlongitude)**  


    Returns the longitude field of this location.

-   **[newInstance(latitude, longitude)](#newinstancelatitude-longitude)**  


    Creates an instance of the `Location` class, with the specified latitude and longitude.


### getDistance(toLocation, unit)

Calculates the distance between this location and the specified location, using an approximation of the haversine formula and the specified unit.

#### Signature

`public Double getDistance(Location toLocation, String unit)`



#### Parameters

-   **_toLocation_**:

    Type: [Location](#location-class)

    The `Location` to which you want to calculate the distance from the current `Location`.

-   **_unit_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The distance unit you want to use: `mi` or `km`.


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### getDistance(firstLocation, secondLocation, unit)

Calculates the distance between the two specified locations, using an approximation of the haversine formula and the specified unit.

#### Signature

`public static Double getDistance(Location firstLocation, Location secondLocation, String unit)`



#### Parameters

-   **_firstLocation_**:

    Type: [Location](#location-class)

    The first of two locations used to calculate distance.

-   **_secondLocation_**:

    Type: [Location](#location-class)

    The second of two locations used to calculate distance.

-   **_unit_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The distance unit you want to use: `mi` or `km`.


#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### getLatitude()

Returns the latitude field of this location.

#### Signature

`public Double getLatitude()`



#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### getLongitude()

Returns the longitude field of this location.

#### Signature

`public Double getLongitude()`



#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

### newInstance(latitude, longitude)

Creates an instance of the `Location` class, with the specified latitude and longitude.

#### Signature

`public static Location newInstance(Decimal latitude, Decimal longitude)`



#### Parameters

-   **_latitude_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

-   **_longitude_**:

    Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)


#### Return Value

Type: [Location](#location-class)

