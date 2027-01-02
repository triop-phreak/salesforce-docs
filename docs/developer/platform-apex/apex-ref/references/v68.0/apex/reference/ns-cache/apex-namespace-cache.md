---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 091190328ed3ac119da10241bfa9a4a65e4d10d9a5df37a903788b9cc027dcb3
title: Cache Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-cache/apex-namespace-cache.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-cache.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1f2001da710dfe39580382358d9c3eb058398488f24a61db18ee14f5a4415de
products:
  - Salesforce Platform
---

# Cache Namespace

The `Cache` namespace contains methods for managing the platform cache.

The following are the classes in the `Cache` namespace.

-   **[CacheBuilder Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/cachebuilder/apex-interface-cache-cachebuilder.md#cachebuilder-interface)**  


    An interface for safely retrieving and removing values from a session or org cache. Use the interface to generate a value that you want to store in the cache. The interface checks for cache misses, which means you no longer need to check for null cache values yourself.

-   **[Org Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/org/apex-class-cache-org.md#org-class)**  


    Use the `Cache.Org` class to add, retrieve, and manage values in the org cache. Unlike the session cache, the org cache is not tied to any session and is available to the organization across requests and to all users.

-   **[OrgPartition Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/orgpartition/apex-class-cache-orgpartition.md#orgpartition-class)**  


    Contains methods to manage cache values in the org cache of a specific partition. Unlike the session cache, the org cache is not tied to any session. It’s available to the org across requests and to all users.

-   **[Partition Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/partition/apex-class-cache-partition.md#partition-class)**  


    Base class of `Cache.OrgPartition` and `Cache.SessionPartition`. Use the subclasses to manage the cache partition for org caches and session caches.

-   **[Session Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/session/apex-class-cache-session.md#session-class)**  


    Use the `Cache.Session` class to add, retrieve, and manage values in the session cache. The session cache is active as long as the user’s Salesforce session is valid (the user is logged in, and the session is not expired).

-   **[SessionPartition Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/sessionpartition/apex-class-cache-sessionpartition.md#sessionpartition-class)**  


    Contains methods to manage cache values in the session cache of a specific partition.

-   **[Cache Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-cache-exceptions.md)**  


    The `Cache` namespace contains exception classes.

-   **[Visibility Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/visibility/apex-enum-cache-visibility.md)**  


    Use the `Cache.Visibility` enumeration in the `Cache.Session` or `Cache.Org` methods to indicate whether a cached value is visible only in the value’s namespace or in all namespaces.


**See Also**  


-   [*Apex Developer Guide*: Platform Cache](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-cache-namespace-overview.html)

