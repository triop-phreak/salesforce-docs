---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 055298c5f923b29d93309386c2377e913b9906cf6d47932cd6e2a0fa2af1ea0d
title: Using Sync Names
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-name-based-apis.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-name-based-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a802914cf402a1e7664198ec3f67f313c4a00d428af0a7b8a8f1e4a7a34431c7
products:
  - Mobile App
---
# Using Sync Names

Mobile SDK provides a collection of APIs for using and managing named sync operations. You can programmatically create and delete named syncs at runtime, run or rerun them by name, and manage named syncs in memory.



## Name-Based APIs (iOS)

Most of these methods are new. Updated methods use the same parameters as their existing analogs for target, options, and updateBlock.

### Get sync status by name

- Swift

  - :
    ```nolang
      var syncStatus = syncManager.getSyncStatus(syncName: syncState.syncName)
```


- Objective-C

  - :

    ```java
    - (nullable
           SFSyncState*)getSyncStatusByName:(NSString*)syncName;
    ```

### Check for an existing sync by name

- Swift

  - :
    ```nolang
      var syncExists = syncManager.hasSync(syncName: syncState.syncName)
```


- Objective-C

  - :

    ```java
    - (BOOL)hasSyncWithName:(NSString*)syncName;
    ```

### Delete a sync configuration by name

- Swift

  - :
    ```nolang
      syncManager.deleteSync(syncName: syncState.syncName)
```


- Objective-C

  - :

    ```java
    - (void)deleteSyncByName:(NSString*)syncName;
    ```

- Create, run, or rerun a named sync configuration

  - : See [Syncing Down](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-native-sync-down.md) and [Syncing Up](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-native-sync-up.md).

- Call cleanResyncGhosts with a named sync configuration

  - : See [Calling cleanResyncGhosts Methods by Sync Name](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-sync-ghosts.md#clean-resync-ghosts-by-name).

## Name-Based APIs (Android)

Most of these methods are new. Overridden methods use the same parameters as their existing analogs for target, options, and callback.

- Get sync status by name

  - :

    ```java
    public SyncState getSyncStatus(String name);
    ```

- Check for an existing sync by name

  - :

    ```java
    public boolean hasSyncWithName(String name);
    ```

- Delete a sync configuration by name

  - :

    ```java
    public void deleteSync(String name);
    ```

- Create, run, or rerun a named sync configuration

  - : See [Syncing Down](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-native-sync-down.md) and [Syncing Up](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-native-sync-up.md).

- Call cleanResyncGhosts with a named sync configuration

  - : See [Calling cleanResyncGhosts Methods by Sync Name](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-sync-ghosts.md#clean-resync-ghosts-by-name).

## Name-Based APIs (Hybrid)

Most of these methods are existing legacy APIs. Wherever a sync ID is accepted, you can pass the sync name instead.

- Get sync status by name

  - : You can use this function to determine if a sync configuration exists. It returns null if the sync configuration doesn’t exist.

    ```java
    getSyncStatus(storeConfig, syncIdOrName, successCB, errorCB)
    ```

- Delete a sync configuration by name

  - :
    ```java
    deleteSync(storeConfig, syncIdOrName, successCB, errorCB)
    ```

- Create and run a named sync configuration

  - : The legacy `syncDown()` function now includes a syncName parameter. If the name is provided, Mobile SDK creates a configuration with the given name. This function fails if the requested sync name already exists.

    ```java
    syncDown(storeConfig, target, soupName, options, syncName, successCB, errorCB)
    ```

    ```java
    syncUp(storeConfig, target, soupName, options, syncName, successCB, errorCB)
    ```

- Run (or rerun) any sync by name

  - : This existing method now has an overload that accepts either a sync ID or name.

    ```java
    reSync(storeConfig, syncIdOrName, successCB, errorCB)
    ```

## Name-Based APIs (React Native)

Most of these methods are existing legacy APIs. Wherever a sync ID is accepted, you can pass the sync name instead.

- Get sync status by name

  - : This existing method now has an overload that accepts either a sync ID or a sync name.

    `getSyncStatus(storeConfig, syncIdOrName, successCB, errorCB)`

- Delete by name

  - : This method, new in Mobile SDK 6.0, accepts either a sync ID or a sync name.

    `deleteSync(storeConfig, syncIdOrName, successCB, errorCB)`

- Create and run a sync with a name - new optional parameter syncName

  - : This existing method now has an optional parameter that accepts a sync name.

    ```java
    syncDown(storeConfig, target, soupName, options, syncName, successCB, errorCB)
    syncUp(storeConfig, target, soupName, options, syncName, successCB, errorCB)
    ```

- Run (or rerun) any sync by name - overloaded to accept id or name

  - : This existing method now has an overload that accepts either a sync ID or a sync name.

    `reSync(storeConfig, syncIdOrName, successCB, errorCB)`

<!-- ## Example -->

## Invoking the Resync Method in Native iOS Apps

Excerpt from `SObject.swift` from MobileSyncExplorerSwift template app. In this example, `updateRemoteData` calls `reSync` with a sync up configuration (kSyncUpName). If that operation succeeds, it then calls `refreshRemoteData` with a sync down configuration (kSyncDownName). This follow-up step ensures that the soup reflects all the latest changes on the server:

<!-- owner=MobileSDK,date="2019-05-16",repo=”SalesforceMobileSDK-Template”,path=”MobileSyncExplorerSwift/MobileSyncExplorerSwift/SObjects/SObjects.swift”,line=358,length=-->

```nolang

func updateRemoteData(_ onSuccess: @escaping ([SObjectData]) -> Void, onFailure:@escaping (NSError?, SyncState?) -> Void) -> Void {
    do {
        try self.syncMgr.reSync(named: kSyncUpName) { [weak self] (syncState) in
            guard let strongSelf = self else {
                return
            }
            switch (syncState.status) {
            case .done:
                do {
                    let objects = try strongSelf.queryLocalData()
                    strongSelf.populateDataRows(objects)
                    try strongSelf.refreshRemoteData({ (sobjs) in
                        onSuccess(sobjs)
                    }, onFailure:  { (error,syncState) in
                        onFailure(error,syncState)
                    }
                    )
                } catch let error as NSError {
                    MobileSyncLogger.e(SObjectDataManager.self, message: "Error with Resync \(error)" )
                    onFailure(error,syncState)
                }
                break
            case .failed:
                MobileSyncLogger.e(SObjectDataManager.self, message: "Resync \(syncState.syncName) failed" )
                onFailure(nil,syncState)
                break
            default:
                break
            }
        }
    } catch {
        onFailure(error as NSError, nil)
    }
}
```



```nolang

func refreshRemoteData(_ completion: @escaping ([SObjectData]) -> Void,
                          onFailure: @escaping (NSError?, SyncState) -> Void)
                          throws -> Void {
    try self.syncMgr.reSync(named: kSyncDownName) { [weak self] (syncState) in
        switch (syncState.status) {
        case .done:
            do {
                let objects = try self?.queryLocalData()
                self?.populateDataRows(objects)
                completion(self?.fullDataRowList ?? [])
            } catch {
                MobileSyncLogger.e(SObjectDataManager.self, message: "Resync \(syncState.syncName) failed \(error)" )
            }
             break
        case .failed:
             MobileSyncLogger.e(SObjectDataManager.self, message: "Resync \(syncState.syncName) failed" )
             onFailure(nil,syncState)
        default:
            break
        }
    }
}
```




## Invoking the Resync Method in Native Android Apps

Excerpt from `SObjectSyncableRepoBase.kt` from MobileSyncExplorerKotlinTemplate.

```java
private suspend fun doSyncUp(): SyncState {
    try {
        return syncManager.suspendReSync(syncUpName)
    } catch (es: SyncManager.ReSyncException.FailedToStart) {
        throw SyncUpException.FailedToStart(cause = es)
    } catch (ef: SyncManager.ReSyncException.FailedToFinish) {
        throw SyncUpException.FailedToFinish(cause = ef)
    }
}

```

Excerpt from `ContactListLoader.java` from Android MobileSyncExplorer native sample app:

```java
public synchronized void syncUp() {
    try {
        syncMgr.reSync(SYNC_UP_NAME /* see usersyncs.json */, new SyncUpdateCallback() {
        @Override
            public void onUpdate(SyncState sync) {
                if (Status.DONE.equals(sync.getStatus())) {
                    syncDown();
                }
            }
        });
    } catch (JSONException e) {
        Log.e(TAG, "JSONException occurred while parsing", e);
    } catch (MobileSyncException e) {
        Log.e(TAG, "MobileSyncException occurred while attempting to sync up", e);
    }
}
```

```java
public synchronized void syncDown() {
    try {
        syncMgr.reSync(SYNC_DOWN_NAME /* see usersyncs.json */, new SyncUpdateCallback() {
        @Override
            public void onUpdate(SyncState sync) {
                if (Status.DONE.equals(sync.getStatus())) {
                    fireLoadCompleteIntent();
                }
            }
        });
    } catch (JSONException e) {
        Log.e(TAG, "JSONException occurred while parsing", e);
    } catch (MobileSyncException e) {
        Log.e(TAG, "MobileSyncException occurred while attempting to sync down", e);
    }
}
```



## Invoking the Resync Method in Hybrid Apps

Excerpt from `MobileSyncExplorer.html` from MobileSyncExplorerHybrid sample app:

```javascript
syncDown: function() {
    cordova.require("com.salesforce.plugin.mobilesync").reSync("syncDownContacts" /* see usersyncs.json */,
                     this.handleSyncUpdate.bind(this));
},
syncUp: function() {
    cordova.require("com.salesforce.plugin.mobilesync").reSync("syncUpContacts" /* see usersyncs.json */,
                    this.handleSyncUpdate.bind(this));},
```
