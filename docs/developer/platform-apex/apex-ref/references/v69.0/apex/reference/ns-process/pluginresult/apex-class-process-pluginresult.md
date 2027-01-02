---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 259555fd1c3c1ddc48af18d57d89ae96ba29cedc50f100dacd029442e6917223
title: PluginResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-process/pluginresult/apex-class-process-pluginresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-process-pluginresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c0c7f24e5f6e5005ca3bc3e5ace64999fff0b45b6353238dd6e828eba8c226d
products:
  - Salesforce Platform
---



# PluginResult Class

Returns output parameters from the class that implements the `Process.Plugin` interface to the flow.

## Namespace

**tip:** We recommend using the `@InvocableMethod` annotation instead of the `Process.Plugin` interface.

-   The interface doesn’t support Blob, Collection, and sObject, data types, and it doesn’t support bulk operations. After you implement the interface on a class, the class can be referenced only from flows.
-   The annotation supports all data types and bulk operations. After you implement the annotation on a class, the class can be referenced from flows, processes, and the Custom Invocable Actions REST API endpoint.
-   Legacy Apex actions aren’t supported in auto-layout in Flow Builder. Legacy Apex actions are only available to be added in free-form in Flow Builder. Existing actions can be edited in both auto-layout and free-form mode.
-   You can customize how invocable actions created with `@InvocableMethod` appear in Flow Builder by using the InvocableActionExtension metadata file. Control parameter order, add picklists, create custom headers, and build partial custom property editors.


[Process](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-process.md)

## PluginResult Properties

The following are properties for `PluginResult`.

-   **[outputParameters](#outputparameters)**  


    Output parameters returned from the class that implements the interface to the flow.


### outputParameters

Output parameters returned from the class that implements the interface to the flow.

#### Signature

`public MAP<String, ANY> outputParameters {get; set;}`



#### Property Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object>

