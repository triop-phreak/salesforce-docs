---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb2c106221c751547fe223da7b19cdd143b07cc3c1326a49aeb77c19fbe40deb
title: Removing Soup Elements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-remove-entries.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-remove-entries.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2293cae33469dbe8ccef2f122b3c471845f9dd70e353035211e7763903a4ddf5
products:
  - Mobile App
---
# Removing Soup Elements

Traditionally, SmartStore methods let you remove soup elements by specifying an array of element IDs. To do so, you usually run a preliminary query to retrieve the candidate IDs, then call the method that performs the deletion. In Mobile SDK 4.2, SmartStore ups the game by adding a query option to its element deletion methods. With this option, you provide only a query, and SmartStore deletes all elements that satisfy that query. This approach delivers a performance boost because both the query and the deletion operation occur in a single call.

## Hybrid Apps

In hybrid apps, you use the third parameter to pass either an ID array or a SmartStore query spec.

```javascript
removeFromSoup([isGlobalStore, ]soupName, entryIdsOrQuerySpec,
    successCB, errorCB)
removeFromSoup([storeConfig, ]soupName, entryIdsOrQuerySpec,
    successCB, errorCB)
```

In addition to success and error callbacks, this function takes the following arguments:

| Parameter Name        | Argument Description                                                                                                                |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `isGlobalStore`       | (Optional) Boolean that indicates whether this operation occurs in a global or user-based SmartStore database. Defaults to `false`. |
| `storeConfig`         | (Optional) `StoreConfig` object that specifies a store name and whether the store is global or user-based.                          |
| `soupName`            | String. Pass in the name of the soup.                                                                                               |
| `entryIdsOrQuerySpec` | Array or QuerySpec object. Pass in the name of the soup.                                                                            |


## Android Native Apps

Android native methods for removing entries give you the option of either handling the transaction yourself, or letting the method handle the transaction transparently. If you set the handleTx argument to `false`, you’re responsible for starting the transaction before the call and ending it afterwards. If you use the overload that doesn’t include handleTx, or if you set handleTx to false, Mobile SDK handles the transaction for you.

### Remove entries by ID array (Android)

To remove entries by ID array in Android native apps, call either of the following methods:

```java
public void delete(String soupName, Long... soupEntryIds)
public void delete(String soupName, Long[] soupEntryIds, boolean handleTx)
```

### Remove entries by query (Android)

To remove entries by query in Android native apps, call either of the following methods:

```java
public void deleteByQuery(String soupName, QuerySpec querySpec)
public void deleteByQuery(String soupName, QuerySpec querySpec, boolean handleTx)
```


In this example, the soup "MySoup" has a string field called "key". To delete all entries that have a key starting with "abc", call the method like this:


```java
store.deleteByQuery("MySoup", QuerySpec.buildLikeQuerySpec(
   "MySoup", "key", "abc%", "key", Order.ascending, 10));


```

## iOS Native Apps

### Remove entries by ID array (iOS)

To remove entries by ID array in iOS native apps, call one of these methods:

#### Objective-C

```objc
- (void)removeEntries:(NSArray*)entryIds fromSoup:(NSString*)soupName error:(NSError **)error;
```


#### Swift

```swift
public func remove(entryIds: [Any], forSoupName: String) -> Void
```

Example:

```swift
remove(entryIds: entries, forSoupNamed: soupName)
```


### Remove entries by query (iOS)

To remove entries by query in iOS native apps, call one of these methods:

#### Objective-C

```objc
- (void)removeEntriesByQuery:(SFQuerySpec*)querySpec
                    fromSoup:(NSString*)soupName;
- (void)removeEntriesByQuery:(SFQuerySpec*)querySpec
                    fromSoup:(NSString*)soupName
                       error:(NSError **)error;
```

In this example, the soup "MySoup" has a string field called "key". To delete all entries that have a key starting with "abc", call the method like this:

```objc
[store removeEntriesByQuery:[SFQuerySpec newLikeQuerySpec:
@"MySoup"withPath:@"key" withLikeKey:@"abc%" withOrderPath:@"key" 
withOrder:kSFSoupQuerySortOrderAscending withPageSize:10]
fromSoup:kTestSoupName
error:&error];
```

#### Swift

```swift
func remove(usingQuerySpec: QuerySpec, entryIds: [Any], forSoupNamed: String) -> Void
```

Example:

```swift
var removed = removeEntries(usingQuerySpec: querySpec, forSoupNamed: soupName)
```

