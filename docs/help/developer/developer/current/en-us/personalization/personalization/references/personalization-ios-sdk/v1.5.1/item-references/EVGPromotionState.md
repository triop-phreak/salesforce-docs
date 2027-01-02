---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 815d2c62adc22a3bd34522f2c5895a70a0e992665606f629ad29f1f2f728a719
title: EVGPromotionState Constants Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.1/item-references/EVGPromotionState.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGPromotionState.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8aff090c6787cc81de745107511c90fcbcf8c3b72ca1afbc462a20bf701d86de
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

| Constant                       | Description                                                                                                                        | Declared in  |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `EVGPromotionStateUndefined`   | Don’t make any changes to the standard promoted content behavior. The default promotion state.                                     | `EVGItems.h` |
| `EVGPromotionStatePrioritized` | Give the associated item a higher priority when evaluating campaign dynamic promoted content rules; ignored for static rules.      | `EVGItems.h` |
| `EVGPromotionStateExcluded`    | Never promote the associated item, even if it otherwise matches promoted content rules; honored for both static and dynamic rules. | `EVGItems.h` |

**See Also**

- [`EVGItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGItem.md)
