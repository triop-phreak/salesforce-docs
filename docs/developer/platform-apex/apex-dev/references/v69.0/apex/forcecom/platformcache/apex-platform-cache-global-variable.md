---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9feb7fb118d1f5e7c9065c4d3087629e1f9493c104ec68ef20141160fceaeb28
title: Use a Visualforce Global Variable for the Platform Cache
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/platformcache/apex-platform-cache-global-variable.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-platform-cache-global-variable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4faadb11d9d8bfbe7b56ac3cffbc67260edccc612a92ec0934f7522c37230d2
products:
  - Salesforce Platform
---

# Use a Visualforce Global Variable for the Platform Cache

You can access cached values stored in the session or org cache from a Visualforce page with global variables.

You can use either the `$Cache.Session` or `$Cache.Org` global variable. Include the global variable’s fully qualified key name with the namespace and partition name.

This output text component retrieves a session cache value using the global variable’s namespace, partition, and key.



```visualforce
<apex:outputText value="{!$Cache.Session.myNamespace.myPartition.key1}"/>

```

This example is similar but uses the `$Cache.Org` global variable to retrieve a value from the org cache.



```visualforce
<apex:outputText value="{!$Cache.Org.myNamespace.myPartition.key1}"/>
```

**note:** The remaining examples show how to access the session cache using the `$Cache.Session` global variable. The equivalent org cache examples are the same except that you use the `$Cache.Org` global variable instead.

Unlike with Apex methods, you can’t omit the `myNamespace.myPartition` prefix to reference the default partition in the org.

If a namespace isn’t defined for the org, use `local` to refer to the org’s namespace.



```visualforce
<apex:outputText value="{!$Cache.Session.local.myPartition.key1}"/>

```

The cached value is sometimes a data structure that has properties or methods, like an Apex list or a custom class. In this case, you can access the properties in the `$Cache.Session` or `$Cache.Org` expression by using dot notation. For example, this markup invokes the `List.size()` Apex method if the value of `numbersList` is declared as a `List`.



```visualforce
<apex:outputText value="{!$Cache.Session.local.myPartition.numbersList.size}"/>
```

This example accesses the value property on the myData cache value that is declared as a custom class.



```visualforce
<apex:outputText value="{!$Cache.Session.local.myPartition.myData.value}"/>
```

If you’re using `CacheBuilder`, qualify the key name with the class that implements the `CacheBuilder` interface and the literal string `_B_`, in addition to the namespace and partition name. In this example, the class that implements `CacheBuilder` is called `CacheBuilderImpl`.



```visualforce
<apex:outputText value="{!$Cache.Session.myNamespace.myPartition.CacheBuilderImpl_B_key1}"/>
```
