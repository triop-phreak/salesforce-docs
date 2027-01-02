---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4bb036b48a76a2bb65002383834edd64c23b40aaa2763f0649497eec5b86336
title: Using the Sync Manager with Global SmartStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-global-smartstore.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-global-smartstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f8cf4ccc96d670ae1d041c0e01a4a57935b11671aebc97f83d9a6c2a3c706c8
products:
  - Mobile App
---
# Using the Sync Manager with Global SmartStore

To use Mobile Sync with a global SmartStore instance, call a static factory method on the sync manager object to get a compatible sync manager instance.

## iOS

- Swift

  - :
    ```nolang
      SyncManager.sharedInstance(store: store!)
```


- Objective-C

  - :

    ```objc
    + (instancetype)
        sharedInstanceForStore:
            (SFSmartStore *)store;
    ```

Returns a sync manager instance that talks to the server as the current user and writes to or reads from the given SmartStore instance. Use this factory method for syncing data with the global SmartStore instance.

- Android

  - :

    ```java
    SyncManager getInstance(UserAccount account, String communityId,  smartStore);
    ```

    Returns a sync manager instance that talks to the server as the given community user and writes to or reads from the given SmartStore instance. Use this factory method for syncing data with the global SmartStore instance.

- Hybrid

  - : In each of the following methods, the optional first argument tells the Mobile Sync plug-in whether to use a global store. This argument accepts a Boolean value or a `StoreConfig` object. If you use a `StoreConfig` object, you can specify `storeName`, `isGlobalStore`, or both, depending on your context. See [Creating and Accessing User-based Stores](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-access-store.md).

    - ```js
      syncDown(isGlobalStore, target, soupName, options, successCB, errorCB);
      syncDown(storeConfig, target, soupName, options, successCB, errorCB);
      ```

    - ```js
      reSync(isGlobalStore, syncId, successCB, errorCB);
      reSync(storeConfig, syncId, successCB, errorCB);
      ```

    - ```js
      syncUp(isGlobalStore, target, soupName, options, successCB, errorCB);
      syncUp(storeConfig, target, soupName, options, successCB, errorCB);
      ```

    - ```js
      getSyncStatus(isGlobalStore, syncId, successCB, errorCB);
      getSyncStatus(storeConfig, syncId, successCB, errorCB);
      ```

## See Also

- [Creating and Accessing User-based Stores](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-access-store.md)
- [Using Global SmartStore](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-global-smartstore.md)
