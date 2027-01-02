---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e420857e52dc0063d6cb4ee5c0c8d7b2603929ac34bc8cae9961620b2a41511e
title: Location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.1/item-reference/location.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a9e78b319b24f1f3185c8b5ec45168ffadef59b57d6101a307f3e345db91d24
products:
  - Salesforce Personalization
---
# Location

Use the `Location` class to associate location information with an Item. It serves use cases such as filtering products based on availability in specific areas.

```java
public class Location
extends java.lang.Object
```

**important:** The `Location` class is intended solely for use with items and is not applicable to other entities or functionalities.

## Fields

| Field                                     | Description                                                              | Modifier and Type  |
| ----------------------------------------- | ------------------------------------------------------------------------ | ------------------ |
| [`city`](#city)                           | Name of the city.                                                        | `java.lang.String` |
| [`latitude`](#latitude)                   | Latitudinal coordinate of the location, should be from `-90` to `90`.    | `java.lang.Double` |
| [`longitude`](#longitude)                 | Longitudinal coordinate of the location, should be from `-180` to `180`. | `java.lang.Double` |
| [`postalCode`](#postalcode)               | Postal code of the location.                                             | `java.lang.String` |
| [`stateProvinceCode`](#stateprovincecode) | Name of the state or province.                                           | `java.lang.String` |

### latitude

```java
public java.lang.Double latitude
```

Latitudinal coordinate of the location, should be from -90 to 90.

### longitude

```java
public java.lang.Double longitude
```

Longitudinal coordinate of the location, should be from -180 to 180.

### city

```java
public java.lang.String city
```

Name of the city.

### stateProvinceCode

```java
public java.lang.String stateProvinceCode
```

Name of the state or province.

### postalCode

```java
public java.lang.String postalCode
```

Postal code of the location.

## Constructors

### Location with Georgraphic Coordinates

Creates a location with geographic coordinates.

```java
public Location(double latitude,
                double longitude)
```

**Parameters:**

| Parameter   | Description                                             |
| ----------- | ------------------------------------------------------- |
| `latitude`  | Latitudinal coordinate, should be from `-90` to `90`    |
| `longitude` | Longitudinal coordinate, should be from `-180` to `180` |

### Location with City and State

Creates a location with city and state.

```java
public Location(java.lang.String city,
                java.lang.String stateProvinceCode)
```

**Parameters:**

| Parameter           | Description                        |
| ------------------- | ---------------------------------- |
| `city`              | City name                          |
| `stateProvinceCode` | State or Province Code (e.g. `MA`) |

### Location with Postal Code

Creates a location with postal code.

```java
public Location(java.lang.String postalCode)
```

**Parameters:**

| Parameter    | Description |
| ------------ | ----------- |
| `postalCode` | Postal code |

## Methods

| Method                                     | Modifier and Type |
| ------------------------------------------ | ----------------- |
| `fromJSONObject(org.json.JSONObject json)` | `static Location` |

### fromJSONObject

```java
public static Location fromJSONObject(org.json.JSONObject json)
```
