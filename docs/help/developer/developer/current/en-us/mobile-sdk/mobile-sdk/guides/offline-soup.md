---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 059d983b79fc04f2ac6dbe4df91eaf06246623163faa14dfb135a264f3d0ebd4
title: Registering a Soup through Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-soup.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-soup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f8bdb6477aeced8b128e35311be8bfca255b67ab64ef40385ad36dab3716b71
products:
  - Mobile App
---
# Registering a Soup through Code

Before you try to access a soup, you’re required to register it.

To register a soup, you provide a soup name and a list of one or more index specifications. If, for some reason, you can't use a configuration file to define your soup structures, here's how you can do the same thing through code. Each of the following code examples builds an index spec array consisting of name, ID, and owner (or parent) ID fields.

You index a soup on one or more fields found in its entries. SmartStore makes sure that these indexes reflect any insert, update, and delete operations. Always specify at least one index field when registering a soup. For example, if you are using the soup as a simple key-value store, use a single index specification with a string type.

**note:** - As of Mobile SDK 6.0, you can register soups in native apps through a JSON configuration file. Where possible, we recommend this strategy over coding. See [Registering Soups with Configuration Files](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-config-files.md).
- If your soup contains unusually large elements (> 1 MB), consider registering it to use external storage. See [Using External Storage for Large Soup Elements](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-external-storage.md).

## Hybrid Apps

The JavaScript function for registering a soup requires callback functions for success and error conditions.



```js
var sfSmartstore = function () {
  return cordova.require("com.salesforce.plugin.smartstore");
};
sfSmartstore().registerSoup(soupName, indexSpecs, successCallback, errorCallback);
```

If the soup does not exist, this function creates it. If the soup exists, registering lets you access it.

### indexSpecs

Use the indexSpecs array to create the soup with predefined indexing. Entries in the indexSpecs array specify how to index the soup. Each entry consists of a `path:type` pair. `path` is the name of an index field; `type` is either “string”, “integer”, “floating”, “full_text”, or “json1”.

```js
var indexSpecs = [
  { path: "Name", type: "string" },
  { path: "Id", type: "string" },
];
```

**note:** - Index paths are case-sensitive and can include compound paths, such as `Owner.Name`.
- Index entries that are missing any fields described in an indexSpecs array are not tracked in that index.
- The type of the index applies only to the index. When you query an indexed field (for example, “`select {soup:path} from {soup}`”), the query returns data of the type that you specified in the index specification.
- Index columns can contain null fields.
- Beginning in Mobile SDK 4.1, you can specify index paths that point to internal (non-leaf) nodes. You can use these paths with `like` and `match` (full-text) queries. Use the `string` type when you define internal node paths.

  For example, consider this element in a soup named “spies”:

  ```js
  {  
     "first_name":"James",
     "last_name":"Bond",
     "address":{  
        "street_number":10,
        "street_name":"downing",
        "city":"london"
     }
  }
  ```

  In this case, “address” is an internal node because it has children. Through the index on the path “address”, you can use a `like` or `match` query to find the “city” value—“london”—in “address”. For example:

  ```js
  SELECT {spies:first_name, spies:last_name} FROM spies WHERE {spies:address} LIKE 'london'
  ```

- Beginning in Mobile SDK 4.1, you can include arrays in index paths, with some restrictions. See [Using Arrays in Index Paths](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-arrays.html).

Still running into issues? See “Creating Index Specs” in the _Mobile SDK Development Guide_ for advanced rules and restrictions.

### successCallback

The success callback function you supply takes one argument: the soup name. For example:

```js
function(soupName) { alert("Soup " + soupName + " was successfully created"); }
```

When the soup is successfully created, `registerSoup()` calls the success callback function to indicate that the soup is ready. Wait to complete the transaction and receive the callback before you begin any activity. If you register a soup under the passed name, the success callback function returns the soup.

### errorCallback

The error callback function takes one argument: the error description string.

```js
function(err) { alert ("registerSoup failed with error: " + err); }
```

During soup creation, errors can happen for various reasons, including:

- An invalid or bad soup name
- No index (at least one index must be specified)
- Other unexpected errors, such as a database error


To find out if a soup exists, use:

```nolang
navigator.smartstore.soupExists(soupName, successCallback, errorCallback);
```

## Android Native Apps

For Android, you define index specs in an array of type `com.salesforce.androidsdk.smartstore.store.IndexSpec`. Each index spec comprises a path—the name of an index field—and a type. Index spec types are defined in the `SmartStore.Type` enum and include the following values:

- `string`
- `integer`
- `floating`
- `full_text`
- `json1`

```nolang
public class OfflineStorage extends SalesforceActivity {
    private  smartStore;
    final IndexSpec[] ACCOUNTS_INDEX_SPEC = {
        new IndexSpec("Name", .Type.string),
        new IndexSpec("Id", .Type.string),
        new IndexSpec("OwnerId", .Type.string)
    };

    public OfflineStorage() {
        smartStore = SmartStoreSDKManager.getInstance().getSmartStore();
        smartStore.registerSoup("Account", ACCOUNTS_INDEX_SPEC);
    }

    // ...
}

```

## iOS Native Apps

For iOS, you define index specs in an array of `SFSoupIndex` objects. Each index spec comprises a path—the name of an index field—and a type. Index spec types are defined as constants in the `SFSoupIndex` class and include the following values:

- `kSoupIndexTypeString`
- `kSoupIndexTypeInteger`
- `kSoupIndexTypeFloating`
- `kSoupIndexTypeFullText`
- `kSoupIndexTypeJSON1`

### Swift

  In Mobile SDK 8.0 and later, a SmartStore native Swift extension provides the following soup registration method:

  ```swift
func createAccountsSoup(name: String) {
    guard let user = UserAccountManager.shared.currentUserAccount,
        let store = SmartStore.shared(withName: SmartStore.defaultStoreName,
            forUserAccount: user),
        let  index1 = SoupIndex(path: "Name", indexType: "String",
            columnName: "Name"),
        let  index2 = SoupIndex(path: "Id", indexType: "String",
            columnName: "Id")
    else {
        return
    }

    do {
        try store.registerSoup(withName: name, withIndices:[index1,index2])
    } catch (let error) {
        SalesforceLogger.d(RootViewController.self,
            message:"Couldn’t create soup \(name).
                Error: \(error.localizedDescription)")
        return
    }
}
```


### Objective-C
  



```objc
NSString* const kAccountSoupName = @"Account";

...
- (SFSmartStore *)store
{
    return [SFSmartStore sharedStoreWithName:kDefaultSmartStoreName];
}

...
- (void)createAccountsSoup {
    if (![self.store soupExists:kAccountSoupName]) {
        NSArray *keys = @[@"path", @"type"];
        NSArray *nameValues = @[@"Name", kSoupIndexTypeString];
        NSDictionary *nameDictionary = [NSDictionary
            dictionaryWithObjects:nameValues forKeys:keys];

        NSArray *idValues = @[@"Id", kSoupIndexTypeString];
        NSDictionary *idDictionary =
            [NSDictionary dictionaryWithObjects:idValues forKeys:keys];

        NSArray *ownerIdValues = @[@"OwnerId", kSoupIndexTypeString];
        NSDictionary *ownerIdDictionary =
            [NSDictionary dictionaryWithObjects:ownerIdValues
                forKeys:keys];

        NSArray *accountIndexSpecs =
            [SFSoupIndex asArraySoupIndexes:@[nameDictionary,
                idDictionary, ownerIdDictionary]];

        NSError* error = nil;
        [self.store registerSoup:kAccountSoupName
                  withIndexSpecs:accountIndexSpecs
                           error:&error];
        if (error) {
            NSLog(@"Cannot create  soup '%@'\nError: '%@'",
                kAccountSoupName, error.localizedDescription);
        }
    }
}
```


**See Also**

- [SmartStore Data Types](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-data-types.md)
- [Using Full-Text Search Queries](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-full-text-search.md)
