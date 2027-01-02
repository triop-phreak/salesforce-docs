---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 977953b0e4f07fcdb6cf99ef4e6b9d237092f3d46210478b48d07bb025d319a1
title: Incremental Syncs with reSync
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-native-inc-sync.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-native-inc-sync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f046a4ab386fbd81aea956e88f8be9f1f6351ff9f43ea7ea3c6dc1403135a38b
products:
  - Mobile App
---
# Incremental Syncs with reSync

For sync up targets and SOQL-based sync down targets, you can incrementally update a pre-defined sync operation. Incremental `reSync` methods download or upload only new or updated records from the source. You can call `reSync` with either a sync ID or a sync name. If you call `reSync` for a sync configuration that has never been run, `reSync` knows to do a full sync.

The following general rules help you decide whether to use `syncUp` and `syncDown`, or `reSync`.

- You can use `syncUp` or `syncDown` anytime you want to do a full sync. You can pass in a sync you’ve defined previously, or you can define the sync in the call.
- You can use `reSync` only to run syncs that are already defined. On the first run, `reSync` performs a full sync. In subsequent syncs, `reSync` returns the delta between the last run and the current state.

During sync down, Mobile SDK checks downloaded records for the modification date field specified by the target and remembers the most recent timestamp. If you request a resync for that sync down, Mobile SDK passes the most recent timestamp, if available, to the sync down target. The sync down target then fetches only records created or updated since the given timestamp. The default modification date field is `lastModifiedDate`.

Of the three built-in sync down targets (MRU, SOSL-based, and SOQL-based), only the SOQL-based sync down target supports `reSync`. To support `reSync` in custom sync down targets, use the `maxTimeStamp` parameter passed during a fetch operation.

## Limitation: There Are Ghosts in the Store!

After an incremental sync down, the following unused records remain in the local soup:

- Records that have been deleted on the server
- Records that no longer satisfy the sync down target

If you choose to remove these orphaned records, you can:

- Run a full sync down operation, or
- Call one of the [`cleanResyncGhosts`](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-sync-ghosts.md) methods

## Invoking the reSync Method

### iOS:

On a sync manager instance, call:

- Swift

  - :
    ```nolang
var syncState =
    try syncManager.reSync(id: syncState.syncId, onUpdate: updateFunc)
```


- Objective-C

  - :

    ```nolang

    - (nullable SFSyncState*) reSync:(NSNumber*)syncId updateBlock:(SFSyncSyncManagerUpdateBlock)updateBlock;
    ```

### Android:

On a `SyncManager` instance, call:

- Kotlin

  - :
    ```kotlin
    suspend fun suspendReSync(syncId: Long): SyncState
    ```

- Java

  - :
    ```java
    SyncState reSync(long syncId, SyncUpdateCallback callback);
    ```

- Hybrid:

  - : Call:

    ```java
    cordova.require("com.salesforce.plugin.MobileSync").reSync(syncId,successCB);
    ```

## Sample Apps

- iOS

  - : The MobileSyncExplorer sample app uses `reSync()` in the `SObjectDataManager` class.

- Android

  - : The MobileSyncExplorer sample app uses `reSync()` in the `ContactListLoader` class.

- Hybrid

  - : The SimpleSync sample app uses `reSync()` in `SimpleSync.html`’s `app.views.SearchPage` class.
