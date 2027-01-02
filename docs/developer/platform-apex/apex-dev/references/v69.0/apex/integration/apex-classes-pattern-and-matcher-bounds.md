---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b988952cc31d4d2baf55b9e60b5d9d5a85a14834ca2e2eb629ff7c549218db7
title: Using Bounds
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/integration/apex-classes-pattern-and-matcher-bounds.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-pattern-and-matcher-bounds.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4282180161f9f8ac56eb549222f21e4d633edf2e78c58c9d04f850c4e35aa6f4
products:
  - Salesforce Platform
---

# Using Bounds

By default, a region is delimited by _anchoring bounds_, which means that the line anchors (such as `^` or `$`) match at the region boundaries, even if the region boundaries have been moved from the start and end of the input string. You can specify whether a region uses anchoring bounds with the `useAnchoringBounds` method. By default, a region always uses anchoring bounds. If you set `useAnchoringBounds` to `false`, the line anchors match only the true ends of the input string.

By default, all text located outside of a region is not searched, that is, the region has _opaque bounds_. However, using _transparent bounds_ it is possible to search the text outside of a region. Transparent bounds are only used when a region no longer contains the entire input string. You can specify which type of bounds a region has by using the `useTransparentBounds` method.

Suppose you were searching the following string, and your region was only the word “STRING”:



```nolang
This is a concatenated STRING of cats and dogs.
```

If you searched for the word “cat”, you wouldn't receive a match unless you had transparent bounds set.
