---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 782b676a920267197b9f8bc523b2ef3fb589d25a6c81388318e2eadece6d2f76
title: EVGCategorizedItem Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.4.0/item-references/EVGCategorizedItem.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCategorizedItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce6e8fe4030c600d49b6a4b01b53f32c6ae1359a847c81797af480cfc702c4df
products:
  - Salesforce Personalization
---
# EVGCategorizedItem Class Reference

| Inherits from          | Declared in  |
| ---------------------- | ------------ |
| `EVGItem` : `NSObject` | `EVGItems.h` |

## Overview

Abstract class. A categorized item belongs to one or more categories.

**See Also**

- [`EVGProduct`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGProduct.md)
- [`EVGArticle`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGArticle.md)
- [`EVGBlog`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGBlog.md)

### categories

The categories that this categorized item belongs to.

```c
@property (nullable, nonatomic, strong) NSArray<EVGCategory*> *categories
```
