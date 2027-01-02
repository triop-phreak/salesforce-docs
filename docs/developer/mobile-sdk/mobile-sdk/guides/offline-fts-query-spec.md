---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76af9796e60fe9f1de05f8959d66028a50716621bbeab00d9490de4738e024f5
title: Full-Text Query Specs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-fts-query-spec.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-fts-query-spec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9206c7cfc7ebebdddf9b798fa91d357c62403f789a0678d21976ed1553424952
products:
  - Mobile App
---
# Full-Text Query Specs

To perform a full-text query, you create a SmartStore "match" query spec using your platform’s match query method. For the `matchKey` argument, you provide a full-text search query.

Use the following methods to create full-text query specs.

**iOS:**

```swift
+ (SFQuerySpec*) newMatchQuerySpec:(NSString*)soupName
                          withPath:(NSString*)path
                      withMatchKey:(NSString*)matchKey
                     withOrderPath:(NSString*)orderPath
                         withOrder:(SFSoupQuerySortOrder)order
                      withPageSize:(NSUInteger)pageSize;

+ (SFQuerySpec*) newMatchQuerySpec:(NSString*)soupName
                   withSelectPaths:(NSArray*)selectPaths
                          withPath:(NSString*)path
                      withMatchKey:(NSString*)matchKey
                     withOrderPath:(NSString*)orderPath
                         withOrder:(SFSoupQuerySortOrder)order
                      withPageSize:(NSUInteger)pageSize;
```

**Android:**

```java
public static QuerySpec buildMatchQuerySpec(
    String soupName, String path, String exactMatchKey,
    String orderPath, Order order, int pageSize)

public static QuerySpec buildMatchQuerySpec(
    String soupName, String[] selectPaths, String path,
    String matchKey, String orderPath, Order order,
    int pageSize)
```

**JavaScript:**

```nolang
  smartstore.buildMatchQuerySpec(
    path, matchKey, order, pageSize, orderPath, selectPaths)
```

