---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 771a5b4df0a0976e92d0eaa0b0372ce527869bb564b34dde4d5abf53179f70fa
title: EVGArticle Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.1/item-references/EVGArticle.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGArticle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3a94da63713ccc03b1aae48fb56804bff3cb3876026af793ac4e854deacdd37
products:
  - Salesforce Personalization
---
# EVGArticle Class Reference

| Inherits from                                                                        | Declared in  |
| ------------------------------------------------------------------------------------ | ------------ |
| [`EVGCategorizedItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCategorizedItem.md) : [`EVGItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGItem.md) : `NSObject` | `EVGItems.h` |

## Overview

An article is content that is typically organized by category or keyword.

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

### articleWithId:

Creates an `EVGArticle` with the required id only.

```c
+ (nonnull instancetype)articleWithId:(nonnull NSString *)evgId
```

**Parameters**

| Parameter | Description                                                                 |
| --------- | --------------------------------------------------------------------------- |
| `evgId`   | See [`[EVGItem evgId]`](EVGItem.md#evgid). This is the only required field. |

**Return Value**

An article which can be further modified.

### articleWithId:name:subTitle:url:evgDescription:

Creates an `EVGArticle` with the required id and most common optionals.

```c
+ (nonnull instancetype)articleWithId:(nonnull NSString *)evgId name:(nullable NSString *)name subTitle:(nullable NSString *)subTitle url:(nullable NSString *)url evgDescription:(nullable NSString *)evgDescription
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

An article which can be further modified.

### articleFromJSONDictionary:

Creates an `EVGArticle` from the provided JSON.

```c
+ (nullable instancetype)articleFromJSONDictionary:(nonnull NSDictionary<NSString*,id> *)json
```

**Parameters**

| Parameter | Description             |
| --------- | ----------------------- |
| `json`    | An article in JSON form |

**Return Value**

An article which can be further modified, or nil if JSON is invalid
