---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f9ca48f709bcbcf85f4b546495537157e6484013076081c8633e32e46525f01
title: Invoking the Sync Up Method with a Custom Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-native-up-target-invoke.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-native-up-target-invoke.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0600b8d5206b85240eac6b49c4e5bb938a0764d623c9d4cf298686694b3d604e
products:
  - Mobile App
---
# Invoking the Sync Up Method with a Custom Target

### iOS:

On a sync manager instance, call:

- Swift

  - :

    ```swift
    func syncUp(target: SyncUpTarget,
                 options: SyncOptions,
                soupName: String,
                onUpdate: ()) -> SyncState
    ```

    Here's an example:

    ```nolang
let syncState = syncManager.syncUp(target: target, options: options,
    soupName: CONTACTS_SOUP, onUpdate: updateFunc)
```


- Objective-C

  - :

    ```java
    - (SFSyncState*)
        syncUpWithTarget:(SFSyncUpTarget*)target
             syncOptions:(SFSyncOptions*)options
                soupName:(NSString*)soupName
             updateBlock:
                  (SFSyncSyncManagerUpdateBlock)updateBlock;
    ```

- Android:

  - : On a `SyncManager` instance, call:

    ```java
    SyncState syncUp(SyncUpTarget target,
        SyncOptions options, String soupName,
        SyncUpdateCallback callback);
    ```

- Hybrid:

  - :

    ```java
    cordova.require("com.salesforce.plugin.mobilesync").
          syncUp(isGlobalStore, target, soupName,
            options, successCB, errorCB);
    cordova.require("com.salesforce.plugin.mobilesync").
          syncUp(storeConfig, target, soupName,
            options, successCB, errorCB);
    ```
