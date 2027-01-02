---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3f1c622ac51cd1d90965fb089b6cc3cbcfe303896460f1eaa1e76653d4777d2
title: Location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.2.3/item-reference/location.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fb1ac4a78a35ab31e54e688eec6521b140f4e8d91a58e2bea7bbdd337cb60fa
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
@Nullable
public java.lang.Double latitude
```

Latitudinal coordinate of the location, should be from -90 to 90.

### longitude

```java
@Nullable
public java.lang.Double longitude
```

Longitudinal coordinate of the location, should be from -180 to 180.

### city

```java
@Nullable
public java.lang.String city
```

Name of the city.

### stateProvinceCode

```java
@Nullable
public java.lang.String stateProvinceCode
```

Name of the state or province.

### postalCode

```java
@Nullable
public java.lang.String postalCode
```

Postal code of the location.

## Constructors

### Location(latitude, longitude)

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

### Location(city, stateProvinceCode)

Creates a location with city and state.

```java
public Location(@NonNull
                java.lang.String city,
                @NonNull
                java.lang.String stateProvinceCode)
```

**Parameters:**

| Parameter           | Description                        |
| ------------------- | ---------------------------------- |
| `city`              | City name                          |
| `stateProvinceCode` | State or Province Code (e.g. `MA`) |

### Location(postalCode)

Creates a location with postal code.

```java
public Location(@NonNull
                java.lang.String postalCode)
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
@Nullable
public static Location fromJSONObject(@NonNull
                                                org.json.JSONObject json)
```
