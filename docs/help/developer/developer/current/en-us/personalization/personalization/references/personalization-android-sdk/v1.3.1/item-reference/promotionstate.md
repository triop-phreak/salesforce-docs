---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5fb5390f693b60c1b7c496cbb12607c2c55bf0387691041acd22708c1d524c7
title: Annotation Type PromotionState
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.1/item-reference/promotionstate.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/promotionstate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e863757cd0cb787cadbeff77255dad79ff7924ad1eaa2561c1c81d635639f2be
products:
  - Salesforce Personalization
---
# Annotation Type PromotionState

Modifies how items will be selected and ordered for promotion. If not defined (`null`), it will not make any changes to the standard promoted content behavior.

```java
@Retention(value=SOURCE)
public @interface PromotionState
```

## Fields

### Excluded

```java
public static final java.lang.String Excluded
```

Never promote the associated item, even if it otherwise matches promoted content rules; honored for both static and dynamic rules.

### Prioritized

```java
public static final java.lang.String Prioritized
```

Give the associated item a higher priority when evaluating campaign dynamic promoted content rules; ignored for static rules.
