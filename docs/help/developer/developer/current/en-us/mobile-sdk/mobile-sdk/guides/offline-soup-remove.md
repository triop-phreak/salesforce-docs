---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4693e1b0ebe2b4b405e648da1a6269cb3b1706a67e5ede308c68d322dbd11629
title: Remove a Soup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-soup-remove.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-soup-remove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 684e0010b8f755e5470ea596611ba9835df7a382ca5aeeaa88e80e7e4efdd2c4
products:
  - Mobile App
---
# Remove a Soup

Removing a soup deletes it. When a user signs out, all soups are deleted automatically. For other occasions in which you want to delete a soup, call the applicable soup removal method.

## Hybrid Apps

In hybrid apps, call:

```nolang
navigator.smartstore.removeSoup(soupName,successCallback,errorCallback);
```

## Android Apps

In Android apps, call:

```java
public void dropSoup ( String soupName )
```

## iOS Apps

Objective-C:

```nolang
- (void)removeSoup:(NSString*)soupName
```

Swift:

```nolang
func removeSoup(soupName: String) -> Void
```

Example:

```swift
store.removeSoup(soupName: soupName)
```

