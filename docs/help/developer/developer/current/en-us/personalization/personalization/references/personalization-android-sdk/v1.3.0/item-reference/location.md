---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df2bee640e5f38ca6545c9068ff48b5fbb24518cc697446a53c55725eade1232
title: Location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.0/item-reference/location.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1e49d1df06c5da254be017160ebfb4a03349b796009297252c482f66bda8e87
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

| Parameter    | Description | Required? |
| ------------ | ----------- | --------- |
| `postalCode` | Postal code | No        |

## Methods

| Method                                     | Modifier and Type |
| ------------------------------------------ | ----------------- |
| `fromJSONObject(org.json.JSONObject json)` | `static Location` |

### fromJSONObject

```java
public static Location fromJSONObject(org.json.JSONObject json)
```
