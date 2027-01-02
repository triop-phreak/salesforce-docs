---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 096b5b99d4eb2bdf9c4f1c3dce8a64884bd9c40c79a5612c45e56bea2cb19895
title: Clear a Soup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-soup-clear.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-soup-clear.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bb6d530c6b7b7bf484656c0203ebc3fdeba912c82273c10f39b155358f8c986
products:
  - Mobile App
---
# Clear a Soup

To remove all entries from a soup, call the soup clearing method.

## Hybrid Apps

In hybrid apps, call:

```javascript
navigator.smartstore.clearSoup(soupName, successCallback, errorCallback);
```

The success callback supports a single parameter that contains the soup name. For example:

```javascript
function(soupName) { alert("Soup " + soupName + " was successfully emptied."); }
```

## Android Apps

In Android apps, call:

```java
public void clearSoup ( String soupName )
```

## iOS Apps

Objective-C:

```nolang
- (void)clearSoup:(NSString*)soupName;
```

Swift:

```nolang
func clearSoup(soupName:) -> Void
```

Example:

```swift
store.clearSoup(soupName: soupName)
```

