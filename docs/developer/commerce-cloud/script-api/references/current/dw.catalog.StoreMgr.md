---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5cdf6b6558558b906a4fcc3a1dedc410237d91388d274b4e6784d0d9efc7efb
title: Class StoreMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.StoreMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2eb6cc31321e74f2ae8f034b9292aac1e4b7bf01dd977444d6b634ceff49fe2
products:
  - B2C Commerce
---

# Class StoreMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.StoreMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreMgr.md)

Provides helper methods for getting stores based on id and querying for
stores based on geolocation.



## Property Summary

| Property | Description |
| --- | --- |
| [allStoreGroups](#allstoregroups): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all the store groups of the current site. |
| [storeIDFromSession](#storeidfromsession): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Get the store id associated with the current session. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [getAllStoreGroups](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreMgr.md#getallstoregroups)() | Returns all the store groups of the current site. |
| static [getStore](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreMgr.md#getstorestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the store object with the specified id or null if store with this  id does not exist in the site. |
| static [getStoreGroup](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreMgr.md#getstoregroupstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the store group with the specified id or null if the store group with this id does not exist in the current site. |
| static [getStoreIDFromSession](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreMgr.md#getstoreidfromsession)() | Get the store id associated with the current session. |
| static [searchStoresByCoordinates](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreMgr.md#searchstoresbycoordinatesnumber-number-string-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Convenience method. |
| static [searchStoresByCoordinates](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreMgr.md#searchstoresbycoordinatesnumber-number-string-number-string-object)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Search for stores based on geo-coordinates. |
| static [searchStoresByPostalCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreMgr.md#searchstoresbypostalcodestring-string-string-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Convenience method. |
| static [searchStoresByPostalCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreMgr.md#searchstoresbypostalcodestring-string-string-number-string-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Search for stores by country/postal code and optionally by additional  filter criteria. |
| static [setStoreIDToSession](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreMgr.md#setstoreidtosessionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Set the store id for the current session. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### allStoreGroups
- allStoreGroups: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all the store groups of the current site.


---

### storeIDFromSession
- storeIDFromSession: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Get the store id associated with the current session. By default, the session store id is null.


---

## Method Details

### getAllStoreGroups()
- static getAllStoreGroups(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all the store groups of the current site.

    **Returns:**
    - The store groups of the current site.


---

### getStore(String)
- static getStore(storeID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Store](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Store.md)
  - : Returns the store object with the specified id or null if store with this
      id does not exist in the site.


    **Parameters:**
    - storeID - the store identifier.

    **Returns:**
    - Store for specified id or null.


---

### getStoreGroup(String)
- static getStoreGroup(storeGroupID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [StoreGroup](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreGroup.md)
  - : Returns the store group with the specified id or null if the store group with this id does not exist in the current site.

    **Parameters:**
    - storeGroupID - the store group identifier.

    **Returns:**
    - The store group for specified id or null.


---

### getStoreIDFromSession()
- static getStoreIDFromSession(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Get the store id associated with the current session. By default, the session store id is null.

    **Returns:**
    - store id, null is returned and means no store id is set on session


---

### searchStoresByCoordinates(Number, Number, String, Number)
- static searchStoresByCoordinates(latitude: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), longitude: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), distanceUnit: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), maxDistance: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [LinkedHashMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.LinkedHashMap.md)
  - : Convenience method.  Same as searchStoresByCoordinates(latitude, longitude, distanceUnit, maxDistance, null).

    **Parameters:**
    - latitude - Latitude coordinate which is the center of the search             area. Must not be null or an exception is thrown.
    - longitude - Longitude coordinate which is the center of the search             area. Must not be null or an exception is thrown.
    - distanceUnit - The distance unit to be used for the calculation.             Supported values are 'mi' and 'km' (for miles and kilometers             respectively). If an invalid value is passed then 'km' will be             used.
    - maxDistance - Area (radius) in DistanceUnit where Stores will be             searched for. If null is passed, a system default is used.

    **Returns:**
    - The stores and their distance from the specified location, sorted
              in ascending order by distance.



---

### searchStoresByCoordinates(Number, Number, String, Number, String, Object...)
- static searchStoresByCoordinates(latitude: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), longitude: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), distanceUnit: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), maxDistance: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), queryString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [LinkedHashMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.LinkedHashMap.md)
  - : Search for stores based on geo-coordinates. The method returns a list of
      stores for the current site that are within a specified distance of a
      location on the earth and which optionally satisfy additional filter
      criteria. If no additional criteria are specified, then this method
      behaves similar to GetNearestStores pipelet. The criteria are specified
      as a querystring, using the same syntax as
      [SystemObjectMgr.querySystemObjects(String, String, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.SystemObjectMgr.md#querysystemobjectsstring-string-string-object)
      
      
      The stores and their distance from the specified location are returned as
      a LinkedHashMap of Store objects to distances, sorting in ascending order
      by distance. The distance is interpreted either in miles or kilometers
      depending on the "distanceUnit" parameter.
      
      
      The latitude and longitude of each store is determined by first looking
      at [Store.getLatitude()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Store.md#getlatitude) and
      [Store.getLongitude()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Store.md#getlongitude). If these are not set, then the
      system deduces the location of the store by looking for a configured
      geolocation matching the store's postal and country codes.


    **Parameters:**
    - latitude - Latitude coordinate which is the center of the search             area. Must not be null or an exception is thrown.
    - longitude - Longitude coordinate which is the center of the search             area. Must not be null or an exception is thrown.
    - distanceUnit - The distance unit to be used for the calculation.             Supported values are 'mi' and 'km' (for miles and kilometers             respectively). If an invalid value is passed then 'km' will be             used.
    - maxDistance - Area (radius) in DistanceUnit where Stores will be             searched for. If null is passed, a system default is used.
    - queryString - optional filter criteria specified as querystring.
    - args - the arguments to fill in the values in the querystring.

    **Returns:**
    - The stores and their distance from the specified location, sorted
              in ascending order by distance.



---

### searchStoresByPostalCode(String, String, String, Number)
- static searchStoresByPostalCode(countryCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), postalCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), distanceUnit: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), maxDistance: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [LinkedHashMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.LinkedHashMap.md)
  - : Convenience method.  Same as searchStoresByPostalCode(countryCode, postalCode, distanceUnit, maxDistance, null).

    **Parameters:**
    - countryCode - The country code for the search area, must not be null.
    - postalCode - The postal code for the center of the search area, must             not be null.
    - distanceUnit - The distance unit to be used for the calculation.             Supported values are 'mi' and 'km' (for miles and kilometers             respectively). If an invalid value is passed then 'km' will be             used.
    - maxDistance - Area (radius) in DistanceUnit where Stores will be             searched for. If null is passed, a system default is used.

    **Returns:**
    - The stores and their distance from the specified location, sorted
              in ascending order by distance.



---

### searchStoresByPostalCode(String, String, String, Number, String, Object...)
- static searchStoresByPostalCode(countryCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), postalCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), distanceUnit: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), maxDistance: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), queryString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [LinkedHashMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.LinkedHashMap.md)
  - : Search for stores by country/postal code and optionally by additional
      filter criteria. This method is analagous to
      [searchStoresByCoordinates(Number, Number, String, Number, String, Object...)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.StoreMgr.md#searchstoresbycoordinatesnumber-number-string-number-string-object)
      but identifies a location on the earth indirectly using country and
      postal code. The method will look first in the saved geolocations of the
      system to find a geolocation matching the passed country and postal code.
      If none is found, this method will return an empty map. If one is found,
      it will use the latitude/longitude of the found geolocation as the center
      of the search.


    **Parameters:**
    - countryCode - The country code for the search area, must not be null.
    - postalCode - The postal code for the center of the search area, must             not be null.
    - distanceUnit - The distance unit to be used for the calculation.             Supported values are 'mi' and 'km' (for miles and kilometers             respectively). If an invalid value is passed then 'km' will be             used.
    - maxDistance - Area (radius) in DistanceUnit where Stores will be             searched for. If null is passed, a system default is used.
    - queryString - An optional search querystring which provides             additional criteria to filter stores by.
    - args - The arguments providing the dynamic values to the             querystring.

    **Returns:**
    - The stores and their distance from the specified location, sorted
              in ascending order by distance.



---

### setStoreIDToSession(String)
- static setStoreIDToSession(storeID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Set the store id for the current session. The store id is also saved on the cookie with the cookie name
      "dw\_store" with no expiration time. Null is allowed to remove store id from session, when null is passed in, the
      cookie will be removed when browser exits.


    **Parameters:**
    - storeID - the id of the store. The leading and trailing white spaces are removed by system from storeID


---


