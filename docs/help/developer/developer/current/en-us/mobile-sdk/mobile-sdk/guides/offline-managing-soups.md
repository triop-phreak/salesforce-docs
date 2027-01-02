---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccc4c4dc4b3d409e27d20b11353d9eb0804d109bce96478dbe12b90fb782844c
title: Managing Soups
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-managing-soups.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-managing-soups.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d309e993e1768cd1a35143e92cda05245b0132b683e1e5fd788eaca94af3dc9
products:
  - Mobile App
---
# Managing Soups

SmartStore provides utility functionality that lets you retrieve soup metadata and perform other soup-level operations. This functionality is available for hybrid, React Native, Android native, and iOS native apps.

## iOS Native Apps

To use soup management APIs in a native iOS app, import `SmartStore/SFSmartStore.h`. You call soup management methods on a shared instance of the `SmartStore` object. Obtain the shared instance by using one of the following `SFSmartStore` class methods.### Using the SmartStore instance for the current user:

- Swift

  - :

    ```swift
    func shared(withName: String) -> SmartStore
    ```

    Example:

    ```js
var store = SmartStore.shared(withName: storeName)
```


- Objective-C

  - :

    ```objc
    + (id)sharedStoreWithName:(NSString*)storeName;
    ```

### Using the SmartStore instance for a specified user:

- Swift

  - :

    ```swift
    func shared(withName: String, forUserAccount: SFUserAccount) -> SmartStore
    ```

    Example:

    ```swift
var store = SmartStore.shared(withName: storeName, forUserAccount: user)
```


- Objective-C

  - :

    ```objc
    + (id)sharedStoreWithName:(NSString*)storeName
                         user:(SFUserAccount *)user;
    ```

    Example:

    ```objc
    self.store = [SFSmartStore sharedStoreWithName:kDefaultSmartStoreName];
    if ([self.store soupExists:@"Accounts"]) {
        [self.store removeSoup:@"Accounts"];
    }
    ```

## Android Native Apps

To use soup management APIs in a native Android app, you call methods on the shared SmartStore instance:



```java

 smartStore =
    SmartStoreSDKManager.getInstance().getSmartStore();
smartStore.clearSoup("user1Soup");
```

## Hybrid Apps

Each soup management function in JavaScript takes two callback functions: a success callback that returns the requested data, and an error callback. Success callbacks vary according to the soup management functions that use them. Error callbacks take a single argument, which contains an error description string. For example, you can define an error callback function as follows:

```javascript
function(e) { alert(“ERROR: “ + e);}
```

To call a soup management function in JavaScript, first invoke the Cordova plug-in to initialize the SmartStore object. You then use the SmartStore object to call the soup management function. The following example defines named callback functions discretely, but you can also define them inline and anonymously.

```js
var sfSmartstore = function () {
  return cordova.require("com.salesforce.plugin.smartstore");
};

function onSuccessRemoveSoup(param) {
  logToConsole()("onSuccessRemoveSoup: " + param);
  $("#div_soup_status_line").html("Soup removed: " + SAMPLE_SOUP_NAME);
}

function onErrorRemoveSoup(param) {
  logToConsole()("onErrorRemoveSoup: " + param);
  $("#div_soup_status_line").html("removeSoup ERROR");
}

sfSmartstore().removeSoup(SAMPLE_SOUP_NAME, onSuccessRemoveSoup, onErrorRemoveSoup);
```

**See Also**

- [Adding SmartStore to Existing Android Apps](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-android-add-smartstore.md)
