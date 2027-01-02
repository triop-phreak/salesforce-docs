---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c91af41310d3449144abd3e3bae19a897d63d7501e0c58e563de89e8a497b96c
title: CacheBuilder Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-cache/cachebuilder/apex-interface-cache-cachebuilder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-cache-cachebuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 254058a262547a299dfc05d1810f4fc0f23de23ec029c907ff3828960466027a
products:
  - Salesforce Platform
---

# CacheBuilder Interface

An interface for safely retrieving and removing values from a session or org cache. Use the interface to generate a value that you want to store in the cache. The interface checks for cache misses, which means you no longer need to check for null cache values yourself.

## Namespace

[Cache](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-cache.md)

-   **[CacheBuilder Methods](#cachebuilder-methods)**  

-   **[CacheBuilder Example Implementation](#cachebuilder-example-implementation)**  


**See Also**  


-   [*Apex Developer Guide*: Safely Cache Values with the CacheBuilder Interface](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-platform-cache-builder.html)

## CacheBuilder Methods

The following are methods for `CacheBuilder`.

-   **[doLoad(var)](#doloadvar)**  


    Contains the logic that builds a cached value. You don’t call this method directly. Instead, it’s called indirectly when you reference the class that implements the `CacheBuilder` interface.


### doLoad(var)

Contains the logic that builds a cached value. You don’t call this method directly. Instead, it’s called indirectly when you reference the class that implements the `CacheBuilder` interface.

#### Signature

`public Object doLoad(String var)`



#### Parameters

-   **_var_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    A case-sensitive alphanumeric string value used to build a cached value. This parameter is also used as part of the unique key that identifies the cached value.


#### Return Value

Type:

Object The value that was cached. Cast the return value to the appropriate type.

## CacheBuilder Example Implementation

This example creates a class called `UserInfoCache` that implements the `CacheBuilder` interface. The class caches the results of a SOQL query run against the User object.


```apex
public with sharing class UserInfoCache implements Cache.CacheBuilder {
    public Object doLoad(String userid) {
        User u = (User)[SELECT Id, IsActive, username FROM User WHERE id =: userid WITH USER_MODE];
        return u;
    }
}
```

This example gets a cached User record based on a user ID. If the value exists in the org cache, it is returned. If the value doesn’t exist, the `doLoad(String var)` method is re-executed, and the new value is cached and returned.


```apex
User batman = (User) Cache.Org.get(UserInfoCache.class, '005XXXXXXXXXXXX');
```

