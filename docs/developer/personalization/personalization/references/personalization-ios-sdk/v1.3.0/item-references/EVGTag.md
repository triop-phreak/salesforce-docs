---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a69c13a5f87b08a4ba61c10e0e69071eb9fe18924529347f2b00cb25e3fd8f0
title: EVGTag Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.0/item-references/EVGTag.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGTag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 270c161fa3977937072d7222de5b1b994768f338723348289617a9b0a9810adc
products:
  - Salesforce Personalization
---
# EVGTag Class Reference

| Inherits from                        | Declared in  |
| ------------------------------------ | ------------ |
| [`EVGItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGItem.md) : `NSObject` | `EVGItems.h` |

## Overview

Additional tags about an item such as `Brand` for products or `Author` and `Keywords` for articles.

### tagType

Required. The type of a tag. See [`EVGTagType`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGTagType.md) for values.

```c
@property (nonatomic) EVGTagType tagType
```

### tagWithId:type:

Creates an `EVGTag` with the required id and type only.

```c
+ (nonnull instancetype)tagWithId:(nonnull NSString *)evgId type:(EVGTagType)type
```

**Parameters**

| Parameter | Description                                         |
| --------- | --------------------------------------------------- |
| `evgId`   | Required, see [`[EVGItem evgId]`](EVGItem.md#evgid) |
| `type`    | Required, see [`EVGTagType`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGTagType.md)         |

**Return Value**

A tag which can be further modified.

### tagWithId:type:name:evgDescription:

Creates an `EVGTag` with the required id and type, and the most common optionals.

```c
+ (nonnull instancetype)tagWithId:(nonnull NSString *)evgId type:(EVGTagType)type name:(nullable NSString *)name evgDescription:(nullable NSString *)evgDescription
```

**Parameters**

| Parameter        | Description                                                 |
| ---------------- | ----------------------------------------------------------- |
| `evgId`          | Required, see [`[EVGItem evgId]`](EVGItem.md#evgid)         |
| `type`           | Required, see [`EVGTagType`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGTagType.md)                 |
| `name`           | See [`[EVGItem name]`](EVGItem.md#name)                     |
| `evgDescription` | See [`[EVGItem evgDescription]`](EVGItem.md#evgdescription) |

**Return Value**

A tag which can be further modified.

### tagFromJSONDictionary:

Creates a tag from the provided JSON.

```c
+ (nullable instancetype)tagFromJSONDictionary:(nonnull NSDictionary<NSString*,id> *)json
```

**Parameters**

| Parameter | Description        |
| --------- | ------------------ |
| `json`    | A tag in JSON form |

**Return Value**

A tag which can be further modified, or nil if JSON is invalid
