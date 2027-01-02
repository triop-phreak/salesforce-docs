---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59cc9a8a66c38e38a8523902719ca33f48ff927caa9a64ca8bef569096bd1490
title: PluginDescribeResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-process/plugindescriberesult/apex-class-process-plugindescriberesult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-process-plugindescriberesult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06734a10a46f1b82908de44465a752f7e27d521e912350dc92cdd241ee3a2b59
products:
  - Salesforce Platform
---



# PluginDescribeResult Class

Describes the input and output parameters for `Process.PluginResult`.

## Namespace

[Process](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-process.md)

**tip:** We recommend using the `@InvocableMethod` annotation instead of the `Process.Plugin` interface.

-   The interface doesn’t support Blob, Collection, and sObject, data types, and it doesn’t support bulk operations. After you implement the interface on a class, the class can be referenced only from flows.
-   The annotation supports all data types and bulk operations. After you implement the annotation on a class, the class can be referenced from flows, processes, and the Custom Invocable Actions REST API endpoint.
-   Legacy Apex actions aren’t supported in auto-layout in Flow Builder. Legacy Apex actions are only available to be added in free-form in Flow Builder. Existing actions can be edited in both auto-layout and free-form mode.
-   You can customize how invocable actions created with `@InvocableMethod` appear in Flow Builder by using the InvocableActionExtension metadata file. Control parameter order, add picklists, create custom headers, and build partial custom property editors.


-   **[PluginDescribeResult Constructors](#plugindescriberesult-constructors)**  

-   **[PluginDescribeResult Properties](#plugindescriberesult-properties)**  


## PluginDescribeResult Constructors

The following are constructors for `PluginDescribeResult`.

-   **[PluginDescribeResult()](#plugindescriberesult)**  


    Creates a new instance of the `Process.PluginDescribeResult` class.


### PluginDescribeResult()

Creates a new instance of the `Process.PluginDescribeResult` class.

#### Signature

`public PluginDescribeResult()`



## PluginDescribeResult Properties

The following are properties for `PluginDescribeResult`.

-   **[description](#description)**  


    This optional field describes the purpose of the plug-in.

-   **[inputParameters](#inputparameters)**  


    The input parameters passed by the `Process.PluginRequest` class from a flow to the class that implements the `Process.Plugin` interface.

-   **[name](#name)**  


    Unique name of the plug-in.

-   **[outputParameters](#outputparameters)**  


    The output parameters passed by the `Process.PluginResult` class from the class that implements the `Process.Plugin` interface to the flow.


### description

This optional field describes the purpose of the plug-in.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Usage

Size limit: 255 characters.

### inputParameters

The input parameters passed by the `Process.PluginRequest` class from a flow to the class that implements the `Process.Plugin` interface.

#### Signature

`public List<Process.PluginDescribeResult.InputParameter> inputParameters {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Process.PluginDescribeResult.InputParameter](https://developer.salesforce.com/docs/platform/apex-ref/references/plugindescriberesult-inputparameter/apex-class-process-plugindescriberesult-inputparameter.md#plugindescriberesultinputparameter-class)>

### name

Unique name of the plug-in.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Usage

Size limit: 40 characters.

### outputParameters

The output parameters passed by the `Process.PluginResult` class from the class that implements the `Process.Plugin` interface to the flow.

#### Signature

`public List<Process.PluginDescribeResult.OutputParameter> outputParameters {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Process.PluginDescribeResult.OutputParameter](https://developer.salesforce.com/docs/platform/apex-ref/references/plugindescriberesult-outputparameter/apex-class-process-plugindescriberesult-outputparameter.md#plugindescriberesultoutputparameter-class)>

