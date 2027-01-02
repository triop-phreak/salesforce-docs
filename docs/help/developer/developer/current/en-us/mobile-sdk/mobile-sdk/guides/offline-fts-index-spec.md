---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2b7e9e207f5d438917ba333671fe171498942bc4053bdf4724bf9e10a6f03fd
title: Full-Text Search Index Specs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-fts-index-spec.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-fts-index-spec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86feb270c33ea7abe1511c61ad0c68e9ccd997015cf509b6eac7338dd23c644f
products:
  - Mobile App
---
# Full-Text Search Index Specs

To use full-text search, you register your soup with one or more full-text-indexed paths. SmartStore provides a _full_text_ index spec for designating index fields.

When you define a path with a full-text index, you can also use that path for non-full-text queries. These other types of queries—”all”, “exact”, “:like”, “range”, and “smart” queries—interpret full-text indexed fields as string indexed fields.

The following examples show how to instantiate a full-text index spec.



## Example

**iOS:**

```swift
[[SFSoupIndex alloc]
    initWithDictionary:@{kSoupIndexPath: @"some_path",
    kSoupIndexType: kSoupIndexTypeFullText}]

```

**Android:**

```java
new IndexSpec("some_path", Type.full_text)
```

**JavaScript:**


```nolang
new navigator.smartstore.SoupIndexSpec("some_path", "full_text")
```

