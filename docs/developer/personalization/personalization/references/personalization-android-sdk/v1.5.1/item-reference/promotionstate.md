---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f64b8946ec7165010958427aa0d10e65e8b749e3bca312edeefe3b76a74b7c3
title: Annotation Type PromotionState
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.5.1/item-reference/promotionstate.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/promotionstate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6b09c7997117b45e8922b2c9b59890d9b092f3e70f7a5e06fba0049ea878ecf
products:
  - Salesforce Personalization
---
# Annotation Type PromotionState

Modifies how items are selected and ordered for promotion. If not defined (`null`), it doesn't change the standard promoted content behavior.

```java
@Retention(SOURCE)
public @interface PromotionState
```

## Fields

### Excluded

```java
static final String Excluded
```

Don't promote the associated item, even if it meets the criteria for promoted content. This restriction applies to both static and dynamic rules.

### Prioritized

```java
static final String Prioritized
```

Prioritize the associated item when evaluating dynamic rules for campaign promoted content. This prioritization applies only to dynamic rules, not to static ones.

## See Also

- [Constant Field Values](https://developer.salesforce.com/docs/marketing/personalization/references/constant-field-values.md)
