---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 002b9905579f67fb3e181cc1aa02f87dc5c3f11e0b280ba7bf3d13198aa5119e
title: Location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.5.0/item-reference/location.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0439fb9e595664eb106c1373ed1536c9e2f59afb82ec38d00e373ab3774b36e2
products:
  - Salesforce Personalization
---
# Location

Use the `Location` class to associate location information with an Item. It serves use cases such as filtering products based on availability in specific areas.

```java
public class Location
extends java.lang.Object
```

**important:** The `Location` class is intended solely for use with items and isn’t applicable to other entities or functionalities.

## Fields

| Field                                     | Description                                                                      | Modifier and Type  |
| ----------------------------------------- | -------------------------------------------------------------------------------- | ------------------ |
| [`city`](#city)                           | Name of the city.                                                                | `java.lang.String` |
| [`latitude`](#latitude)                   | Latitudinal coordinate of the location. The value must be from `-90` to `90`.    | `java.lang.Double` |
| [`longitude`](#longitude)                 | Longitudinal coordinate of the location. The value must be from `-180` to `180`. | `java.lang.Double` |
| [`postalCode`](#postalcode)               | Postal code of the location.                                                     | `java.lang.String` |
| [`stateProvinceCode`](#stateprovincecode) | Name of the state or province.                                                   | `java.lang.String` |

### latitude

```java
@Nullable
@FloatRange(from=-90.0,
            to=90.0)
public Double latitude
```

Latitudinal coordinate of the location. The value must be from `-90` to `90`.

### longitude

```java
@Nullable
@FloatRange(from=-180.0,
            to=180.0)
public Double longitude
```

Longitudinal coordinate of the location. The value must be from `-180` to `180`.

### city

```java
@Nullable
public String city
```

Name of the city.

### stateProvinceCode

```java
@Nullable
public String stateProvinceCode
```

Name of the state or province.

### postalCode

```java
@Nullable
public String postalCode
```

Postal code of the location.

## Constructors

### Location with Geographic Coordinates

Creates a location with geographic coordinates.

```java
public Location(@FloatRange(from=-90.0,to=90.0)
                double latitude,
                @FloatRange(from=-180.0,to=180.0)
                double longitude)
```

**Parameters:**

| Parameter   | Description                                                     |
| ----------- | --------------------------------------------------------------- |
| `latitude`  | Latitudinal coordinate. The value must be from `-90` to `90`    |
| `longitude` | Longitudinal coordinate. The value must be from `-180` to `180` |

### Location with City and State

Creates a location with city and state.

```java
public Location(@NonNull
                String city,
                @NonNull
                String stateProvinceCode)
```

**Parameters:**

| Parameter           | Description                                |
| ------------------- | ------------------------------------------ |
| `city`              | City name                                  |
| `stateProvinceCode` | State or Province Code (for example, `MA`) |

### Location with Postal Code

Creates a location with postal code.

```java
public Location(@NonNull
                String postalCode)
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
