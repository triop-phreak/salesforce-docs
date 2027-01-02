---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b79281c306e56d82b9d23fa9faca56881176b8d0fb1bc5f9585c4bff2a08b645
title: EVGBlog Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.0/item-references/EVGBlog.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGBlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 532f48f291caec3cb5fcf2ef1d7d639822ab4b40180bc80136dfe3875a3726c1
products:
  - Salesforce Personalization
---
# EVGBlog Class Reference

| Inherits from                                                                        | Declared in  |
| ------------------------------------------------------------------------------------ | ------------ |
| [`EVGCategorizedItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCategorizedItem.md) : [`EVGItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGItem.md) : `NSObject` | `EVGItems.h` |

## Overview

A blog is content that is typically presented as reverse chronologically sorted on a single topic.

### modifiedDate

Date and time when this article was last modified.

```c
@property (nullable, nonatomic, strong) NSDate *modifiedDate
```

**See Also**

- [`EVGItem published`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGItem.md#published)

### subTitle

Subtitle for this article.

```c
@property (nullable, nonatomic, copy) NSString *subTitle
```

### blogWithId:

Creates an `EVGBlog` with the required ID only.

```c
+ (nonnull instancetype)blogWithId:(nonnull NSString *)evgId
```

**Parameters**

| Parameter | Description                                                                 |
| --------- | --------------------------------------------------------------------------- |
| `evgId`   | See [`[EVGItem evgId]`](EVGItem.md#evgid). This is the only required field. |

**Return Value**

A blog which can be further modified.

### blogWithId:name:subTitle:url:evgDescription:

Creates an `EVGBlog` with the required id and most common optionals.

```c
+ (nonnull instancetype)blogWithId:(nonnull NSString *)evgId name:(nullable NSString *)name subTitle:(nullable NSString *)subTitle url:(nullable NSString *)url evgDescription:(nullable NSString *)evgDescription
```

**Parameters**

| Parameter        | Description                                             |
| ---------------- | ------------------------------------------------------- |
| `evgId`          | See `[EVGItem evgId]`. This is the only required field. |
| `name`           | See `[EVGItem name]`                                    |
| `subTitle`       | See subTitle                                            |
| `url`            | See [EVGItem url]                                       |
| `evgDescription` | See [EVGItem evgDescription]                            |

**Return Value**

A blog which can be further modified.

### blogFromJSONDictionary:

Creates an `EVGBlog` from the provided JSON.

```c
+ (nullable instancetype)blogFromJSONDictionary:(nonnull NSDictionary<NSString*,id> *)json
```

**Parameters**

| Parameter | Description         |
| --------- | ------------------- |
| `json`    | A blog in JSON form |

**Return Value**

A blog which can be further modified, or nil if JSON is invalid
