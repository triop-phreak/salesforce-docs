---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fa5ac9ddd66eb6f21ddaa0310a11370c4716f1dbd640b26c27b5ffeef6d2c2d
title: Class Geolocation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.util.Geolocation.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69ed7315093cfbbbbd5625eca9032fddb9e4a725d4ff16e4f84563e13e438062
products:
  - B2C Commerce
---

# Class Geolocation

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.util.Geolocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md)

Read-only class representing a position on the earth (latitude and longitude)
and information associated with that location (e.g. country, city, etc). The
Commerce Cloud Digital system can provide geolocation information for a Request
and this information can be used in customer group segmentation rules.


Note: This class is not related to the store locator API (i.e. the
GetNearestStores pipelet) which uses a static set of store locations loaded
into the system by the merchant.


This product includes GeoLite2 data created by MaxMind, available from
[http://www.maxmind.com](http://www.maxmind.com).



## Property Summary

| Property | Description |
| --- | --- |
| [available](#available): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns 'true' if a valid GeoLocation was found for the IP address  (meaning at least Latitude and Longitude were found), false otherwise. |
| [city](#city): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the city name in English associated with this location. |
| [countryCode](#countrycode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the ISO country code associated with this location. |
| [countryName](#countryname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the country name in English that the system associates with this location on the  earth. |
| [latitude](#latitude): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Get the latitude coordinate associated with this location which is a  number between -90.0 and +90.0. |
| [longitude](#longitude): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Get the longitude coordinate associated with this location which is a  number between -180.0 and +180.0. |
| [metroCode](#metrocode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the metro code associated with this location. |
| [postalCode](#postalcode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the postal code associated with this location. |
| [regionCode](#regioncode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the region (e.g. |
| [regionName](#regionname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the region (e.g. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Geolocation](#geolocationstring-string-string-string-string-string-string-number-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Constructor for a Geolocation object |

## Method Summary

| Method | Description |
| --- | --- |
| [getCity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md#getcity)() | Get the city name in English associated with this location. |
| [getCountryCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md#getcountrycode)() | Get the ISO country code associated with this location. |
| [getCountryName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md#getcountryname)() | Get the country name in English that the system associates with this location on the  earth. |
| [getLatitude](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md#getlatitude)() | Get the latitude coordinate associated with this location which is a  number between -90.0 and +90.0. |
| [getLongitude](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md#getlongitude)() | Get the longitude coordinate associated with this location which is a  number between -180.0 and +180.0. |
| [getMetroCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md#getmetrocode)() | Get the metro code associated with this location. |
| [getPostalCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md#getpostalcode)() | Get the postal code associated with this location. |
| [getRegionCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md#getregioncode)() | Get the region (e.g. |
| [getRegionName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md#getregionname)() | Get the region (e.g. |
| [isAvailable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Geolocation.md#isavailable)() | Returns 'true' if a valid GeoLocation was found for the IP address  (meaning at least Latitude and Longitude were found), false otherwise. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### available
- available: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns 'true' if a valid GeoLocation was found for the IP address
      (meaning at least Latitude and Longitude were found), false otherwise.



---

### city
- city: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the city name in English associated with this location.


---

### countryCode
- countryCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the ISO country code associated with this location.


---

### countryName
- countryName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the country name in English that the system associates with this location on the
      earth.



---

### latitude
- latitude: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Get the latitude coordinate associated with this location which is a
      number between -90.0 and +90.0.



---

### longitude
- longitude: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Get the longitude coordinate associated with this location which is a
      number between -180.0 and +180.0.



---

### metroCode
- metroCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the metro code associated with this location.


---

### postalCode
- postalCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the postal code associated with this location.


---

### regionCode
- regionCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the region (e.g. province or state) code for this location.


---

### regionName
- regionName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the region (e.g. province in state) name in English that the system
      associates with this location.



---

## Constructor Details

### Geolocation(String, String, String, String, String, String, String, Number, Number)
- Geolocation(countryCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), countryName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), regionCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), regionName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), metroCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), city: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), postalCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), latitude: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), longitude: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))
  - : Constructor for a Geolocation object

    **Parameters:**
    - countryCode - the ISO country code associated with this location.  The [two-character ISO          3166-1 alpha code](http://en.wikipedia.org/wiki/ISO\_3166-1) for the country.
    - countryName - the country name in English that the system associates with this location on the  earth.
    - regionCode - the region (e.g. province or state) code for this location.  This is a string up to three characters long containing the subdivision portion of the  [code](http://en.wikipedia.org/wiki/ISO\_3166-2).
    - regionName - the region (e.g. province in state) name in English that the system  associates with this location.
    - metroCode - the metro code associated with this location.  The metro code of the location if the location is in the US. See the  [  Google AdWords API](https://developers.google.com/adwords/api/docs/appendix/cities-DMAregions) for values
    - city - the city name in English associated with this location.
    - postalCode - the postal code associated with this location.
    - latitude - the latitude coordinate associated with this location which is a  number between -90.0 and +90.0.
    - longitude - the longitude coordinate associated with this location which is a  number between -180.0 and +180.0.


---

## Method Details

### getCity()
- getCity(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the city name in English associated with this location.

    **Returns:**
    - the city that the system associates with this location on the
              earth.



---

### getCountryCode()
- getCountryCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the ISO country code associated with this location.

    **Returns:**
    - The [two-character ISO
              3166-1 alpha code](http://en.wikipedia.org/wiki/ISO\_3166-1) for the country.



---

### getCountryName()
- getCountryName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the country name in English that the system associates with this location on the
      earth.


    **Returns:**
    - the country name that the system associates with this location on the
              earth.



---

### getLatitude()
- getLatitude(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Get the latitude coordinate associated with this location which is a
      number between -90.0 and +90.0.


    **Returns:**
    - The latitude of the location as a floating point number.


---

### getLongitude()
- getLongitude(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Get the longitude coordinate associated with this location which is a
      number between -180.0 and +180.0.


    **Returns:**
    - The longitude of the location as a floating point number.


---

### getMetroCode()
- getMetroCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the metro code associated with this location.

    **Returns:**
    - The metro code of the location if the location is in the US. See
              the [Google AdWords API](https://developers.google.com/adwords/api/docs/appendix/cities-DMAregions) for returned values.



---

### getPostalCode()
- getPostalCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the postal code associated with this location.

    **Returns:**
    - The postal code of the location. Postal codes are not available
              for all countries. In some countries, this will only contain part
              of the postal code.



---

### getRegionCode()
- getRegionCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the region (e.g. province or state) code for this location.

    **Returns:**
    - This is a string up to three characters long containing the
              subdivision portion of the [code](http://en.wikipedia.org/wiki/ISO\_3166-2).



---

### getRegionName()
- getRegionName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the region (e.g. province in state) name in English that the system
      associates with this location.


    **Returns:**
    - the region name that the system associates with this location on
              the earth.



---

### isAvailable()
- isAvailable(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns 'true' if a valid GeoLocation was found for the IP address
      (meaning at least Latitude and Longitude were found), false otherwise.


    **Returns:**
    - 'true' if a valid GeoLocation was found for the IP address
      (meaning at least Latitude and Longitude were found), false otherwise.



---


