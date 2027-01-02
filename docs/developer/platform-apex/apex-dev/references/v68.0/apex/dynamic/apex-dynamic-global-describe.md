---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9299d2c0c3bdc5adc022cbba65752b061415e803f5030f73a07962a6fd536f5c
title: Accessing All sObjects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/dynamic/apex-dynamic-global-describe.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-global-describe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a76aff988bf64a9bbf7816a7a42296599f757cd0f8c6412cbba0b67a4280959d
products:
  - Salesforce Platform
---

# Accessing All sObjects

Use the Schema `getGlobalDescribe` method to return a map that represents the relationship between all sObject names (keys) to sObject tokens (values). For example:



```apex
Map<String, Schema.SObjectType> gd = Schema.getGlobalDescribe();
```

The map has the following characteristics:

- It is dynamic, that is, it is generated at runtime on the sObjects currently available for the organization, based on permissions.
- The sObject names are case insensitive.
- The keys are prefixed with the namespace, if any.^(\*)
- The keys reflect whether the sObject is a custom object.

^(\*) Starting with Apex saved using Salesforce API version 28.0, the keys in the map that `getGlobalDescribe` returns are always prefixed with the namespace, if any, of the code in which it is running. For example, if the code block that makes the `getGlobalDescribe` call is in namespace NS1, and a custom object named MyObject\_\_c is in the same namespace, the key returned is `NS1__MyObject__c`. For Apex saved using earlier API versions, the key contains the namespace only if the namespace of the code block and the namespace of the sObject are different. For example, if the code block that generates the map is in namespace N1, and an sObject is also in N1, the key in the map is represented as`MyObject__c`. However, if the code block is in namespace N1, and the sObject is in namespace N2, the key is`N2__MyObject__c`.

Standard sObjects have no namespace prefix.

**note:** If the `getGlobalDescribe` method is called from an installed managed package, it returns sObject names and tokens for Chatter sObjects, such as NewsFeed and UserProfileFeed, even if Chatter is not enabled in the installing organization. This is not true if the `getGlobalDescribe` method is called from a class not within an installed managed package.
