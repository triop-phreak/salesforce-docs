---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16a59d4e429c96a5bcd33dba9c8494dc9de7af139d43d50998f5205e361fcfa0
title: About Sync Statuses
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-sync-statuses.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-sync-statuses.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77dc5e7cf5622e74513ce30204d5004579a887124ff721540ccbd3c09f6b8098
products:
  - Mobile App
---
# About Sync Statuses

To enable full control over “in-flight” sync operations, Mobile SDK 7.1 adds a new status that indicates that the operation has been stopped.

Before Mobile SDK 7.1, each sync operation progressed through a cycle of statuses: `new`, `running`, and either `failed` or `done`. Mobile SDK 7.1 adds a `stopped` status to the final step, changing the cycle as follows:

1.  `new`
2.  `running`
3.  `stopped` | `failed` | `done`

When key events occur, sync statuses are updated as follows.

| Event                                                                                                           | Previous Status     | Reported Status |
| --------------------------------------------------------------------------------------------------------------- | ------------------- | --------------- |
| App creates a sync object                                                                                       | —                   | new             |
| Sync object is submitted for running by a call to a sync down or sync up method, or by a first call to `reSync` | new                 | running         |
| Sync operation completes successfully                                                                           | running             | done            |
| Sync operation fails to complete                                                                                | running             | failed          |
| A sync manager stop request is detected                                                                         | running             | stopped         |
| Sync manager restarts with the `restartStoppedSyncs` parameter set to true                                      | stopped             | running         |
| `reSync` is called                                                                                              | stopped/failed/done | running         |

![Flow chart showing how sync status changes at key events](https://developer.salesforce.com/docs/media/sync-status-flow.png)

**note:** - Any call to a `reSync` method on a currently running sync operation fails.
- Any call to a `reSync`, `syncDown`, `syncUp`, or `cleanResyncGhosts` method fails if the sync manager state is not in the `accepting_syncs` state.
- If any sync operations are running when the sync manager is first initialized—for example, if the app recently crashed shortly after starting syncs—the sync manager sets their statuses to `stopped`.

## Getting Sync Objects by Status

Beginning with Mobile SDK 7.1, sync manager objects support a `getSyncsWithStatus` method that returns all sync state objects whose status matches a given value. You can use this method, for example, to iterate through all stopped syncs and restart them manually.

**note:** To assume manual restart control over stopped syncs, call the sync manager’s `restart` method with `restartStoppedSyncs` set to false.

**iOS**

- Swift

  - :
    ```nolang
    open class func getSyncsWithStatus(_ store: ,
                                        status: SyncStatus) -> [SyncState]
    ```

- Objective-C

  - :
    ```nolang
    + (NSArray<SFSyncState>) getSyncsWithStatus:(SFSmartStore*)store
                                         status:(SFSyncStateStatus)status;
    ```

**Android (Java)**

```nolang
public static List<SyncState> getSyncsWithStatus( store, Status status)
```
