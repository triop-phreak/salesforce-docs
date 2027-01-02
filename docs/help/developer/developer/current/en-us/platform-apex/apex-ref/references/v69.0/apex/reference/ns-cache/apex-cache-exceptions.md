---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 923e1dbc8f2c47bd005b12fb51979619d5c1f77344d255b302c565e68686d6e2
title: Cache Exceptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-cache/apex-cache-exceptions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-cache-exceptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04c734d882be74c78b5e0a5a24c090f834b351758937d3f17a3a9c9a8463d378
products:
  - Salesforce Platform
---

# Cache Exceptions

The `Cache` namespace contains exception classes.

All exception classes support built-in methods for returning the error message and exception type. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/exception/apex-classes-exception-methods.md) in the *Apex Developer Guide*.

The `Cache` namespace contains these exceptions.

|Exception|Thrown when|
|---------|-----------|
|`Cache.Session.SessionCacheException`|An error occurred while adding or retrieving a value in the session cache.|
|`Cache.Session.SessionCacheNoSessionException`|An attempt is made to access the cache when the session cache isn’t available.|
|`Cache.Org.OrgCacheException`|An attempt is made to access a partition that doesn’t exist or whose name is invalid.|
|`Cache.InvalidParamException`|An invalid parameter value is passed into a method of `Cache.Session` or `Cache.Org`. This error occurs when:<ul><li>The key referenced is null or empty or is not alphanumeric.</li><li>The key isn’t qualified with the namespace and partition in the format `<namespace>.<partition>.<key>`.</li><li>The key isn’t qualified in the format `<key>` for the default partition, or for a key inserted through the partition object.</li><li>The namespace referenced is null or empty.</li><li>The partition name is null or empty or is not alphanumeric.</li><li>Another referenced value is null.</li></ul>|
|`Cache.ItemSizeLimitExceededException`|A cache `put` call is made with an item that exceeds the maximum size limit. To fix this error, break the item into multiple, smaller items.|
|`Cache.BulkApiKeysLimitExceededException`|The number of key parameters passed into a bulk method - `get(keys)` or `contains(setOfKeys)` exceeds the maximum limit of 10.|
|`Cache.PlatformCacheInvalidOperationException`|A cache `put` or `remove` call is made that is not allowed. For example, when calling `put` or `remove` inside a Visualforce constructor.|
|`Cache.CacheBuilderExecutionException`|This error occurs when the execution of the CacheBuilder fails; this could be due to an error in parsing, a permissions error while accessing records, or an issue with Apex callouts.|
|`Cache.InvalidCacheBuilderException`|A `get(CacheBuilder cb, String key)`, `remove(CacheBuilder cb, String key)`, or `validateCacheBuilder(CacheBuilder cb)` method is called but the `cb` parameter is a class that does not implement the `Cache.CacheBuilder` interface.|

