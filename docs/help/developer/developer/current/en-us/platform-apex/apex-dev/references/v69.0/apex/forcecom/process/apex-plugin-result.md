---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3760ad85817c9cb8e19319b000f9bbd0051995baf127fbe93d61c6b2c32ea0c3
title: Using the Process.PluginResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/process/apex-plugin-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-plugin-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76a92cd41bb8c4e0d05cd9d1df85f0b787dfe8d092f6421d6f739c1c378f2215
products:
  - Salesforce Platform
---



# Using the `Process.PluginResult` Class

The `Process.PluginResult` class returns output parameters from the class that implements the interface to the flow.

**tip:** We recommend using the `@InvocableMethod` annotation instead of the `Process.Plugin` interface.

-   The interface doesn’t support Blob, Collection, and sObject, data types, and it doesn’t support bulk operations. After you implement the interface on a class, the class can be referenced only from flows.
-   The annotation supports all data types and bulk operations. After you implement the annotation on a class, the class can be referenced from flows, processes, and the Custom Invocable Actions REST API endpoint.
-   Legacy Apex actions aren’t supported in auto-layout in Flow Builder. Legacy Apex actions are only available to be added in free-form in Flow Builder. Existing actions can be edited in both auto-layout and free-form mode.
-   You can customize how invocable actions created with `@InvocableMethod` appear in Flow Builder by using the InvocableActionExtension metadata file. Control parameter order, add picklists, create custom headers, and build partial custom property editors.

You can instantiate the `Process.PluginResult` class using one of the following formats:

- `Process.PluginResult (Map<String,Object>)`
- `Process.PluginResult (String, Object)`


Use the map when you have more than one result or when you don't know how many results are returned.

The following is an example of instantiating a `Process.PluginResult` class.



```apex
        string url = 'https://docs.google.com/document/edit?id=abc';
                String status = 'Success';
                Map<String,Object> result = new Map<String,Object>();
                result.put('url', url);
                result.put('status',status);
                new Process.PluginResult(result);
```
