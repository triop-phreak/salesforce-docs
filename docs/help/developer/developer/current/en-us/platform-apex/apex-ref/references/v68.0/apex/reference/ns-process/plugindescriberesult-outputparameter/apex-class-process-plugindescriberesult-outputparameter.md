---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 056b7269421f4aa59ce541893e329380ff9f7f7580a09e92d64e0e26fbec2dd5
title: PluginDescribeResult.OutputParameter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-process/plugindescriberesult-outputparameter/apex-class-process-plugindescriberesult-outputparameter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-process-plugindescriberesult-outputparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3820961fc1c26153a26bd0ccbed332fad5aab43d664fe333c53c4e613b97307d
products:
  - Salesforce Platform
---



# PluginDescribeResult.OutputParameter Class

Describes the output parameter for `Process.PluginResult`.

## Namespace

[Process](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-process.md)

**tip:** We recommend using the `@InvocableMethod` annotation instead of the `Process.Plugin` interface.

-   The interface doesn’t support Blob, Collection, and sObject, data types, and it doesn’t support bulk operations. After you implement the interface on a class, the class can be referenced only from flows.
-   The annotation supports all data types and bulk operations. After you implement the annotation on a class, the class can be referenced from flows, processes, and the Custom Invocable Actions REST API endpoint.
-   Legacy Apex actions aren’t supported in auto-layout in Flow Builder. Legacy Apex actions are only available to be added in free-form in Flow Builder. Existing actions can be edited in both auto-layout and free-form mode.
-   You can customize how invocable actions created with `@InvocableMethod` appear in Flow Builder by using the InvocableActionExtension metadata file. Control parameter order, add picklists, create custom headers, and build partial custom property editors.


-   **[PluginDescribeResult.OutputParameter Constructors](#plugindescriberesultoutputparameter-constructors)**  

-   **[PluginDescribeResult.OutputParameter Properties](#plugindescriberesultoutputparameter-properties)**  


## PluginDescribeResult.OutputParameter Constructors

The following are constructors for `PluginDescribeResult.OutputParameter`.

-   **[PluginDescribeResult.OutputParameter(name, description, parameterType)](#plugindescriberesultoutputparametername-description-parametertype)**  


    Creates a new instance of the `Process.PluginDescribeResult.OutputParameter` class using the specified name, description, and parameter type.

-   **[PluginDescribeResult.OutputParameter(name, parameterType)](#plugindescriberesultoutputparametername-parametertype)**  


    Creates a new instance of the `Process.PluginDescribeResult.OutputParameter` class using the specified name, description, and parameter type.


### PluginDescribeResult.OutputParameter(name, description, parameterType)

Creates a new instance of the `Process.PluginDescribeResult.OutputParameter` class using the specified name, description, and parameter type.

#### Signature

`public PluginDescribeResult.OutputParameter(String name, String description, Process.PluginDescribeResult.ParameterType parameterType)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Unique name of the plug-in.

-   **_description_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Describes

    the purpose of the plug-in.

-   **_parameterType_**:

    Type: Process.PluginDescribeResult.ParameterType

    The data type of the input parameter.


### PluginDescribeResult.OutputParameter(name, parameterType)

Creates a new instance of the `Process.PluginDescribeResult.OutputParameter` class using the specified name, description, and parameter type.

#### Signature

`public PluginDescribeResult.OutputParameter(String name, Process.PluginDescribeResult.ParameterType parameterType)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Unique name of the plug-in.

-   **_parameterType_**:

    Type: Process.PluginDescribeResult.ParameterType

    The data type of the input parameter.


## PluginDescribeResult.OutputParameter Properties

The following are properties for `PluginDescribeResult.OutputParameter`.

-   **[Description](#description)**  


    This optional field describes the purpose of the plug-in.

-   **[Name](#name)**  


    Unique name of the plug-in.

-   **[ParameterType](#parametertype)**  


    The data type of the output parameter.


### Description

This optional field describes the purpose of the plug-in.

#### Signature

`public String Description {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Usage

Size limit: 255 characters.

### Name

Unique name of the plug-in.

#### Signature

`public String Name {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Usage

Size limit: 40 characters.

### `ParameterType`

The data type of the output parameter.

#### Signature

`public Process.PluginDescribeResult.ParameterType ParameterType {get; set;}`



#### Property Value

Type: [Process.PluginDescribeResult.ParameterType](https://developer.salesforce.com/docs/platform/apex-ref/references/plugindescriberesult-parametertype/apex-enum-process-plugindescriberesult-parametertype.md)

