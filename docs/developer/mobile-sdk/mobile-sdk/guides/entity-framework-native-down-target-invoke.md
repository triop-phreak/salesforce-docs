---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 017eafc4e4c5ddff30b2cc6a026d089f8dcc0169ceffb701198816bf23bdd28b
title: Invoking the Sync Down Method with a Custom Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-native-down-target-invoke.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-native-down-target-invoke.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f953a7fee2ab4f80201fbfeee4382a3b45cbd0d1a2f93d00dfee8cc79b38105e
products:
  - Mobile App
---
# Invoking the Sync Down Method with a Custom Target

### iOS:

Pass an instance of your custom `SFSyncDownTarget` class to the `SFMobileSyncSyncManager` sync down method:

- Swift

  - :
    ```nolang
    func syncDown(target: SyncDownTarget,
                soupName: String,
                onUpdate: ()) -> SyncState
    ```

- Objective-C

  - :
    ```nolang
    - (SFSyncState*)
        syncDownWithTarget:(SFSyncDownTarget*)target
                  soupName:(NSString*)soupName
               updateBlock:
                  (SFSyncSyncManagerUpdateBlock)updateBlock;
    ```

- Android:

  - : Pass an instance of your custom `SyncDownTarget` class to the `SyncManager` sync down method:

    ```nolang
    SyncState syncDown(SyncDownTarget target, SyncOptions options, String soupName, SyncUpdateCallback callback);
    ```

### Hybrid:

- &nbsp;

  - :

    1.  Create a target object with the following property settings:

        - Set `type` to "custom".
        - Set at least one of the following properties:

          - iOS (if supported):

            - : Set `iOSImpl` to the name of your iOS custom class.

          - Android (if supported):

            - : Set `androidImpl` to the package-qualified name of your Android custom class.

        The following example supports both iOS and Android:

        ```nolang
        var target =
        {type:"custom",
         androidImpl:
         "com.salesforce.samples.notesync.ContentSoqlSyncDownTarget",
         iOSImpl:"SFContentSoqlSyncDownTarget",
         …
        };
        ```

    2.  Pass this target to the hybrid sync down method:

        ```nolang
        cordova.require("com.salesforce.plugin.MobileSync").syncDown(target, …);
        ```
