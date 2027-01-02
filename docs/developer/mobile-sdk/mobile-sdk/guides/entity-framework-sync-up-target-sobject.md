---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2118ab227e39f89b3127d9be2aae74c9d8d7966e997d37739c1dea8950eb17dc
title: Using the sObject Collection Sync Up Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-sync-up-target-sobject.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-sync-up-target-sobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce28fa8e350ca02b587dee45a9905286c207743dbc765108f0760d61177ded5b
products:
  - Mobile App
---
# Using the sObject Collection Sync Up Target

For the very best performance in large sync up operations, Mobile SDK 10.1 introduced an sObject collection sync up target.

#### iOS Native

_Swift_

```
CollectionSyncUpTarget
```

_Objective-C_

```
SFCollectionSyncUpTarget
```

#### Android Native

```
CollectionSyncUpTarget
```

This target enhances the standard sync up target behavior by using the Salesforce sObject Collections API. This API sends local records to the server in batches of up to 200 records. This target can be up to five times faster than the Batch sync up target, and up to 10 times faster than the standard single record sync up target.

**note:** Actual performance can vary depending on specific records, sObjects, and network conditions.

## iOS Native



**Objective-C**

```nolang
SFCollectionSyncUpTarget* target = [[SFCollectionSyncUpTarget alloc] init];
// or
SFCollectionSyncUpTarget* target =
    [[SFCollectionSyncUpTarget alloc] initWithCreateFieldlist:createList
                                              updateFieldlist:updateList];

[syncManager syncUpWithTarget:target
                      options:options
                     soupName:soupName
                  updateBlock:updateBlock];
```

## Android Native

```java
CollectionSyncUpTarget target = new CollectionSyncUpTarget();
// or
CollectionSyncUpTarget target = new CollectionSyncUpTarget(createFieldlist, updateFieldlist);

syncManager.syncUp(target, options, soupName, callback);
```

## Hybrid and React Native

Existing sync up targets in hybrid and React Native apps automatically use the sObject collection sync up target.

**note:** This behavior replaces the automatic use of the Batch sync up target. The new sObject collection target is backwards compatible, and should result in improved performance without requiring any changes to your code.



To use a different sync up target implementation such as the legacy `SyncUpTarget` class, specify that class in the “androidImpl” or “iOSImpl” setting.

## Usage in Sync Config Files

By default, sync up targets defined in sync config files use sObject Collection APIs. For example, the following sync configuration creates an sObject Collection sync up target.

```nolang
{
  "syncs": [
    {
      "syncName": "syncUpContacts",
      "syncType": "syncUp",
      "soupName": "contacts",
      "target":
          {"createFieldlist":
              ["FirstName",
               "LastName",
               "Title",
               "MobilePhone",
               "Email",
               "Department",
               "HomePhone"]
          },
      "options":
          {"fieldlist":
              ["Id",
               "FirstName",
               "LastName",
               "Title",
               "MobilePhone",
               "Email",
               "Department",
               "HomePhone"],
           "mergeMode":"LEAVE_IF_CHANGED"
          }
      }
   ]
}
```

## See Also

- [Invoking the Sync Up Method with a Custom Target](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-native-up-target-invoke.md)
- [“sObject Collections” in _REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_sobjects_collections.htm)
