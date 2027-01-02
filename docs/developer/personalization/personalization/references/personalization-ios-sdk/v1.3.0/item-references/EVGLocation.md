---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b75cb2cce5575d7fa2a1496c0d34afef693ea07e9462f0e8bfb64cd8be3fa19a
title: EVGLocation Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.0/item-references/EVGLocation.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGLocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8beaad7af5638c78e948ceb4b7dce6eff89a9e0614e63df96ff9baad3839c9dd
products:
  - Salesforce Personalization
---
# EVGLocation Class Reference

| Inherits from | Declared in   |
| ------------- | ------------- |
| `NSObject`    | `EVGItems.h ` |

## Overview

Use the `EVGLocation` class to associate location information with an Item. It serves use cases such as filtering products based on availability in specific areas.

**important:** The `EVGLocation` class is intended solely for use with items and is not applicable to other entities or functionalities.

## latitude

Latitudinal coordinate of the location, should be from -90 to 90.

```c
@property (nullable, nonatomic, strong) NSNumber *latitude
```

## longitude

Longitudinal coordinate of the location, should be from -180 to 180.

```c
@property (nullable, nonatomic, strong) NSNumber *longitude
```

## city

Name of the city.

```c
@property (nullable, nonatomic, copy) NSString *city
```

## stateProvinceCode

Name of the state or province.

```c
@property (nullable, nonatomic, copy) NSString *stateProvinceCode
```

## postalCode

Postal code of the location.

```c
@property (nullable, nonatomic, copy) NSString *postalCode
```

## locationWithLatitude:longitude:

Creates a location with geographic coordinates.

```c
+ (nullable instancetype)locationWithLatitude:(double)latitude longitude:(double)longitude
```

**Parameters**

| Parameter   | Description                                         |
| ----------- | --------------------------------------------------- |
| `latitude`  | Latitudinal coordinate, should be from -90 to 90    |
| `longitude` | Longitudinal coordinate, should be from -180 to 180 |

## locationWithCity:stateProvinceCode:

Creates a location with city and state.

```c
+ (nullable instancetype)locationWithCity:(nonnull NSString *)city stateProvinceCode:(nonnull NSString *)stateProvinceCode
```

**Parameters**

| Parameter           | Description                        |
| ------------------- | ---------------------------------- |
| `city`              | City name                          |
| `stateProvinceCode` | State or Province Code (e.g. `MA`) |

## locationWithPostalCode:

Creates a location with postal code.

```c
+ (nullable instancetype)locationWithPostalCode:(nonnull NSString *)postalCode
```

**Parameters**

| Parameter    | Description |
| ------------ | ----------- |
| `postalCode` | Postal code |

## locationFromJSONDictionary:

Creates a location from the provided JSON.

```c
+ (nullable instancetype)locationFromJSONDictionary:(nonnull NSDictionary<NSString*,id> *)json
```

**Parameters**

| Parameter | Description             |
| --------- | ----------------------- |
| `json`    | A location in JSON form |

**Return Value**

A location which can be further modified, or nil if JSON is invalid
