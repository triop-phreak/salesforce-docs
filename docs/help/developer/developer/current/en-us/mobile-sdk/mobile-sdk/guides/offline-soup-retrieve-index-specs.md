---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46e1978936623b5f6f6d251e2a8fff2c2135fd25ed3abd646bcaa1d531572790
title: Retrieve a Soup’s Index Specs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-soup-retrieve-index-specs.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-soup-retrieve-index-specs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3adfd26add4bf27270c888410b381848af1ddad00e1c78f32bfbc4de17e3d5fb
products:
  - Mobile App
---
# Retrieve a Soup’s Index Specs

If you want to examine or display the index specifications for a soup, call the applicable index specs retrieval method.

## Hybrid Apps

In hybrid apps, call:

```javascript
getSoupIndexSpecs();
```

In addition to the success and error callback functions, this function takes a single argument, `soupName`, which is the name of the soup. For example:

```javascript
navigator.smartstore.getSoupIndexSpecs(soupName, successCallback, errorCallback);
```

The success callback supports a single parameter that contains the array of index specs. For example:

```javascript
function(indexSpecs) { alert("Soup " + soupName +
    " has the following indexes:" + JSON.stringify(indexSpecs); }
```

## Android Apps

```java
public IndexSpec [] getSoupIndexSpecs ( String soupName )
```

## iOS Apps

Objective-C:

```nolang
- (NSArray*)indicesForSoup:(NSString*)soupName
```

Swift:

```nolang
func indices(forSoupNamed: String) -> [SoupIndex]
```

Example:

```swift
var soupIndices = store.indices(forSoupNamed:name)
```

