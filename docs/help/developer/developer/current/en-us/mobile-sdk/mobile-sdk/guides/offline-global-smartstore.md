---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5dedb91a3871d550173df5e44852d3b88ca8e48b3326dfe9e28657d054f22d66
title: Using Global SmartStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-global-smartstore.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-global-smartstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af35c8ebdc58f27df161faa139d9524f0c09adfe8fd4407d6269699872e87197
products:
  - Mobile App
---
# Using Global SmartStore

Although you usually tie a SmartStore instance to a specific customer’s credentials, you can also access a global instance for special requirements.

Under certain circumstances, some applications require access to a SmartStore instance that is not tied to Salesforce authentication. This situation can occur in apps that store application state or other data that does not depend on a Salesforce user, organization, or community. To address this situation, Mobile SDK supports global stores that persists beyond the app’s life cycle.

Data stored in global stores does not depend on user authentication and therefore is not deleted at logout. Since a global store remains intact after logout, you are responsible for deleting its data when the app exits. Mobile SDK provides APIs for this purpose.

**important:** Do not store user-specific data in global SmartStore. Doing so violates Mobile SDK security requirements because user data can persist after the user logs out.

## Android APIs

In Android, you access global SmartStore through an instance of `SmartStoreSDKManager`.

- Returns a global SmartStore instance with the specified database name. You can set `dbName` to any string other than “smartstore”. Set `dbName` to null to use the default global SmartStore database.

  ```java
    public  getGlobal(String dbName)
  ```

- Checks if a global SmartStore instance exists with the specified database name. Set `dbName` to null to verify the existence of the default global SmartStore.

  ```java
  public boolean hasGlobal(String dbName)
  ```

- Deletes the specified global SmartStore database. You can set this name to any string other than “smartstore”. Set `dbName` to null to remove the default global SmartStore.

  ```java
  public void removeGlobal(String dbName)
  ```

## iOS APIs

In iOS, you access global SmartStore through an instance of `SFSmartStore`.

- Returns a global SmartStore instance with the specified database name. You can set `storeName` to any string other than “defaultStore”. Set `storeName` to `kDefaultSmartStoreName` to use the default global SmartStore.

**Objective-C:**

```objc
+ (id)sharedGlobalStoreWithName:(NSString *)storeName
```

**Swift:**

```java
var gstore = SmartStore.sharedGlobal(withName: storeName)
```


- Deletes the specified global SmartStore database. You can set `storeName` to any string other than “defaultStore”. Set `storeName` to `kDefaultSmartStoreName` to use the default global SmartStore.

**Objective-C:**

```objc
+ (void)removeSharedGlobalStoreWithName:(NSString *)storeName
```

**Swift:**

```swift
SmartStore.removeSharedGlobal(withName: storeName)
```


## Hybrid APIs

Most SmartStore JavaScript soup methods take an optional first argument that specifies whether to use global SmartStore. This argument can be a Boolean value or a `StoreConfig` object. If this argument is absent, Mobile SDK uses the default user store.

For example:

```javascript
querySoup([isGlobalStore, ]soupName, querySpec,
    successCB, errorCB);
querySoup([storeConfig, ]soupName, querySpec,
    successCB, errorCB);
```

SmartStore defines the following functions for removing stores. Each function takes success and error callbacks. The `removeStore()` function also requires either a `StoreConfig` object that specifies the store name, or just the store name as a string.

```javascript
removeStore(storeConfig, successCB, errorCB);
removeAllGlobalStores(successCB, errorCB);
removeAllStores(successCB, errorCB);
```


## See Also

- [SmartStore Stores](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-store-types.md)
- [Managing Stores](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-managing-stores.md)
- [Creating and Accessing User-based Stores](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-access-store.md)
