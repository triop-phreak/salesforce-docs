---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8069b18b8c525bb355bea67658110030bcf19f8f89cdbb6bd932868729aec220
title: EVGCategory Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.3/item-references/EVGCategory.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31d3347758dac6fee76eb1d1715404b8093288381e5bb4acc9ad4fd489a992bb
products:
  - Salesforce Personalization
---
# EVGCategory Class Reference

| Inherits from          | Declared in  |
| ---------------------- | ------------ |
| `EVGItem` : `NSObject` | `EVGItems.h` |

## Overview

A category organizes other items and is contained in a hierarchy.

## isDepartment

If `YES`, this category is a department. Dynamic promoted content can be configured to only choose categories that are also departments.

```c
@property (nonatomic) BOOL isDepartment
```

### categoryWithId:

Creates an `EVGCategory` with the required id only.

```c
+ (nonnull instancetype)categoryWithId:(nonnull NSString *)evgId
```

**Parameters**

| Parameter | Description                                                                 |
| --------- | --------------------------------------------------------------------------- |
| `evgId`   | See [`[EVGItem evgId]`](EVGItem.md#evgid). This is the only required field. |

**Return Value**

A category which can be further modified.

### categoryWithId:isDepartment:name:evgDescription:

Creates an `EVGCategory` with the required id and most common optionals.

```c
+ (nonnull instancetype)categoryWithId:(nonnull NSString *)evgId isDepartment:(BOOL)isDepartment name:(nullable NSString *)name evgDescription:(nullable NSString *)evgDescription
```

**Parameters**

| Parameter        | Description                                                                 |
| ---------------- | --------------------------------------------------------------------------- |
| `evgId`          | See [`[EVGItem evgId]`](EVGItem.md#evgid). This is the only required field. |
| `isDepartment`   | See [`isDepartment`](#isdepartment)                                         |
| `name`           | See [`[EVGItem name]`](EVGItem.md#name)                                     |
| `evgDescription` | See [`[EVGItem evgDescription]`](EVGItem.md#evgdescription)                 |

**Return Value**

A category which can be further modified.

### categoryFromJSONDictionary:

Creates an `EVGCategory` from the provided JSON.

```c
+ (nullable instancetype)categoryFromJSONDictionary:(nonnull NSDictionary<NSString*,id> *)json
```

**Parameters**

| Parameter | Description             |
| --------- | ----------------------- |
| `json`    | A category in JSON form |

**Return Value**

A category which can be further modified, or `nil` if JSON is invalid
