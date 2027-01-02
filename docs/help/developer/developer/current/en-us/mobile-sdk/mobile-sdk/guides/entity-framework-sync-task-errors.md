---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a49a6b3058e7f303fb2a89ac88cf3126ec61c4d020da185228e2fcf59787c29b
title: About Sync Task Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-sync-task-errors.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-sync-task-errors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c80c92159d2ef859b36c8c950191a59fdbc9b09c055a66d68f08da82431a49bf
products:
  - Mobile App
---
# About Sync Task Errors

In Mobile SDK 7.1 and later, sync task methods return error information consistently across platforms.

Sync tasks—sync down, sync up, resync, and clean resync ghosts—can fail for the following reasons:

- Invalid ID or name
- The requested sync operation is already running
- Sync manager is stopped or stopping

To inform apps of the nature of failures, sync methods in Mobile SDK 7.1 and later return error information as follows.

- On iOS:

  - Swift methods throw a `SyncState` object.
  - Objective-C methods include an `NSError**` parameter.
    Earlier versions of these methods are deprecated.

- On Android, these methods throw `MobileSyncException`.

## New and Updated Sync and Resync Methods in Mobile SDK 7.1



### New iOS Methods

- Objective-C

  - : The following methods now support and `NSError` parameter.

    ```nolang
    - (nullable SFSyncState*)
        syncDownWithTarget:(SFSyncDownTarget*)target
                   options:(SFSyncOptions*)options
                  soupName:(NSString*)soupName
                  syncName:(*nullable* NSString*)syncName
               updateBlock:(SFSyncSyncManagerUpdateBlock)updateBlock
                     error:(NSError**)error
    ;
    - (*nullable* SFSyncState*)
        syncUpWithTarget:(SFSyncUpTarget*)target
                 options:(SFSyncOptions*)options
                soupName:(NSString*)soupName
                syncName:(*nullable* NSString*)syncName
             updateBlock:(SFSyncSyncManagerUpdateBlock)updateBlock
                   error:(NSError**)error;

    - (*nullable* SFSyncState*)
             reSync:(NSNumber*)syncId
        updateBlock:(SFSyncSyncManagerUpdateBlock)updateBlock
              error:(NSError**) error;

    - (*nullable* SFSyncState*)
        reSyncByName:(NSString*)syncName
         updateBlock:(SFSyncSyncManagerUpdateBlock)updateBlock
               error:(NSError**)error NS_SWIFT_NAME(reSync(named:onUpdate:));
    ```

### Updated iOS Methods

- Swift

  - : The following methods now throw a `SyncState` object.

    ```nolang
    open func syncDown(target: SyncDownTarget,
                      options: SyncOptions,
                     soupName: String,
                     syncName: String?,
         onUpdate updateBlock: @escaping SyncUpdateBlock) throws -> SyncState

    open func syncUp(target: SyncUpTarget,
                    options: SyncOptions,
                   soupName: String,
                   syncName: String?,
       onUpdate updateBlock: @escaping SyncUpdateBlock) throws -> SyncState

    open func reSync(id syncId: NSNumber,
          onUpdate updateBlock: @escaping SyncUpdateBlock) throws -> SyncState

    open func reSync(
              named syncName: String,
        onUpdate updateBlock: @escaping SyncUpdateBlock) throws -> SyncState
    ```

## Deprecated iOS Methods in Mobile SDK 7.1

- Objective-C

  - : Existing sync methods that do not support an `NSError` output parameter are slated for removal in a future major release.

    ```nolang
    - (nullable SFSyncState*)
        syncDownWithTarget:(SFSyncDownTarget*)target
                   options:(SFSyncOptions*)options
                  soupName:(NSString*)soupName
                  syncName:(*nullable* NSString*)syncName
               updateBlock:(SFSyncSyncManagerUpdateBlock)updateBlock;

    - (nullable SFSyncState*)
        syncUpWithTarget:(SFSyncUpTarget*)target
                 options:(SFSyncOptions*)options
                soupName:(NSString*)soupName
                syncName:(*nullable* NSString*)syncName
             updateBlock:(SFSyncSyncManagerUpdateBlock)updateBlock;

    - (nullable SFSyncState*)
             reSync:(NSNumber*)syncId
        updateBlock:(SFSyncSyncManagerUpdateBlock)updateBlock;

    - (nullable SFSyncState*)
        reSyncByName:(NSString*)syncName
         updateBlock:(SFSyncSyncManagerUpdateBlock)updateBlock;
    ```

## See Also

For changes to `cleanResyncGhosts` methods, see [Handling “Ghost” Records After Sync Down Operations](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-sync-ghosts.md).
