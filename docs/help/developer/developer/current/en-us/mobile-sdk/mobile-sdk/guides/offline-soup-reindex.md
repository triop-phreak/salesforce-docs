---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f468128594291b793ab5901cd2d44fae9db90b61d921cc165000ab197f85a830
title: Reindex a Soup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-soup-reindex.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-soup-reindex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b76ca5dc468aa3827c6dfebf5a2e334d9b83c65668b4e0efbb01ac9b0eec4d36
products:
  - Mobile App
---
# Reindex a Soup

Use reindexing if you previously altered a soup without reindexing the data, but later you want to make sure all elements in the soup are properly indexed. Both `alterSoup()` and `reindexSoup()` perform better for conversion to, or creation of, JSON1 index specs than for other index spec types.

## Hybrid Apps

In hybrid apps, call:

```javascript
navigator.smartstore.reIndexSoup(soupName, listOfPaths, successCallback, errorCallback);
```

In addition to the success and error callback functions, this function takes these arguments:

| Parameter Name | Argument Description                                      |
| -------------- | --------------------------------------------------------- |
| `soupName`     | String. Pass in the name of the soup.                     |
| `listOfPaths`  | Array. List of index paths on which you want to re-index. |

The success callback supports a single parameter that contains the soup name. For example:

```javascript
function(soupName) { alert("Soup " + soupName +
    " was successfully re-indexed."); }
```

## Android Apps

In Android apps, call:

```java
public void reIndexSoup(String soupName, String[] indexPaths, boolean handleTx)
```

## iOS Apps

Objective-C:

```nolang
- (BOOL) reIndexSoup:(NSString*)soupName
      withIndexPaths:(NSArray*)indexPaths
```

In Swift, use the Objective-C method.
