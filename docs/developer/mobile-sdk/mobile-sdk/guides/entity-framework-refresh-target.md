---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79180063938ea9066c94e48ff8026815ffe049b21a81d6b908b2d52a86a1bc94
title: Using the Refresh Sync Down Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-refresh-target.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-refresh-target.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 405f035bd1b456b26b2830bb8584851fd719dc82e9102f3a1e97a80516fb2005
products:
  - Mobile App
---
# Using the Refresh Sync Down Target

Many apps download records, cache all of them, and then let users edit them from the SmartStore cache when connectivity drops. Local “offline” work is quick and efficient—a great user experience—but, when connectivity resumes, it's important to refresh the cached records with server updates.

To maximize performance and efficiency, Mobile SDK provides a refresh sync down target. The refresh target supports a single call that doesn't require preparatory coding. You create an instance of the target with a soup name, an object type, and a list of fields. You then pass the target instance to a sync down method. The refresh target gathers IDs of the pertinent soup records, queries the server for the current field values, and then refreshes the soup.

## Refresh Target APIs

The refresh sync down target is available on iOS and Android for native, React native, and hybrid apps.

**iOS**

_Class_:

<sfdocstbl><table><col /><col /><thead><tr><th>Swift</th><th>Objective-C</th></tr></thead><tbody><tr><td><code>RefreshSyncDownTarget</code></td><td><code>SFRefreshSyncDownTarget</code></td></tr></tbody></table></sfdocstbl>
_Factory method_:

- Swift

  - :

    ```nolang
    RefreshSyncDownTarget.newSyncTarget(soupName:objectType:fieldList:)
    ```

    Here's an example:

    ```nolang
    let refreshTarget = RefreshSyncDownTarget.newSyncTarget("MySoup", objectType: "Contact", fieldList: ["Id","Name"])
    ```



- Objective-C

  - :

    ```nolang

      + (SFRefreshSyncDownTarget*) newSyncTarget:(NSString*)soupName objectType:(NSString*)objectType fieldlist:(NSArray*)fieldlist
    ```

**Android**

_Class_:

```java
com.salesforce.androidsdk.mobilesync.util.RefreshSyncDownTarget
```

_Constructor_:



```java
public RefreshSyncDownTarget(List<String> fieldlist,
    String objectType, String soupName)
```

**JavaScript (Hybrid, React Native)**

_Function_:



```javascript
var target = {soupName:xxx, type:"refresh",
    sobjectType:yyy, fieldlist:["Id", ...]};
```
