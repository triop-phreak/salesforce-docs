---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d45acb000ddcfc7e44a59cd2c9500f4f5d27e1e16137662f23a25e53b80afd25
title: EVGPromotionState Constants Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.2/item-references/EVGPromotionState.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGPromotionState.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a22e56fecd677f08b082830cfc82c275d89815309fa7a08f9fd36caec72d2a7e
products:
  - Salesforce Personalization
---
# EVGPromotionState Constants Reference

| Declared in  | References              |
| ------------ | ----------------------- |
| `EVGItems.h` | [`EVGItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGItem.md) |

## Overview

Modifies how items will be selected and ordered for promotion.

### Definition

```c
typedef NS_ENUM(NSInteger, EVGPromotionState ) {
   EVGPromotionStateUndefined = 0,
   EVGPromotionStatePrioritized,
   EVGPromotionStateExcluded,
};
```

### Constants

| Constant                       | Description                                                                                                                        | Declared in   |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `EVGPromotionStateUndefined`   | Don’t make any changes to the standard promoted content behavior. The default promotion state.                                     | `EVGItems.h ` |
| `EVGPromotionStatePrioritized` | Give the associated item a higher priority when evaluating campaign dynamic promoted content rules; ignored for static rules.      | `EVGItems.h ` |
| `EVGPromotionStateExcluded`    | Never promote the associated item, even if it otherwise matches promoted content rules; honored for both static and dynamic rules. | `EVGItems.h`  |

**See Also**

- [`EVGItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGItem.md)
