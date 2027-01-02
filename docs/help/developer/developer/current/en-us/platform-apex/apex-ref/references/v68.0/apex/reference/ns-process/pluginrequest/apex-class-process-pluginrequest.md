---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9520232081ad863c563f1ecc773ce2b9fb926d39c0430daeb2e60f4abe43a8d9
title: PluginRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-process/pluginrequest/apex-class-process-pluginrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-process-pluginrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56ec68c2efbc8c86c1d21c46dfd810fd0772fd690872b566dd4e7b86ba0f18d2
products:
  - Salesforce Platform
---



# PluginRequest Class

Passes input parameters from the class that implements the `Process.Plugin` interface to the flow.

## Namespace

[Process](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-process.md)

**tip:** We recommend using the `@InvocableMethod` annotation instead of the `Process.Plugin` interface.

-   The interface doesn’t support Blob, Collection, and sObject, data types, and it doesn’t support bulk operations. After you implement the interface on a class, the class can be referenced only from flows.
-   The annotation supports all data types and bulk operations. After you implement the annotation on a class, the class can be referenced from flows, processes, and the Custom Invocable Actions REST API endpoint.
-   Legacy Apex actions aren’t supported in auto-layout in Flow Builder. Legacy Apex actions are only available to be added in free-form in Flow Builder. Existing actions can be edited in both auto-layout and free-form mode.
-   You can customize how invocable actions created with `@InvocableMethod` appear in Flow Builder by using the InvocableActionExtension metadata file. Control parameter order, add picklists, create custom headers, and build partial custom property editors.


## PluginRequest Properties

The following are properties for `PluginRequest`.

-   **[inputParameters](#inputparameters)**  


    Input parameters that are passed from the class that implements the `Process.Plugin` interface to the flow.


### inputParameters

Input parameters that are passed from the class that implements the `Process.Plugin` interface to the flow.

#### Signature

`public MAP<String,ANY> inputParameters {get; set;}`



#### Property Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object>

