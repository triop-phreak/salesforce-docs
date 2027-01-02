---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71708995e12f08884bb7a56569dcf3c8d192f0a55c9aa6d9569cd103915c7c20
title: PluginDescribeResult.InputParameter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-process/plugindescriberesult-inputparameter/apex-class-process-plugindescriberesult-inputparameter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-process-plugindescriberesult-inputparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d22bfc904eb75340ae9b5ca7356c4e3a08bb45b4d35d91a8de0140dd2e29f658
products:
  - Salesforce Platform
---



# PluginDescribeResult.InputParameter Class

Describes the input parameter for `Process.PluginResult`.

## Namespace

[Process](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-process.md)

**tip:** We recommend using the `@InvocableMethod` annotation instead of the `Process.Plugin` interface.

-   The interface doesn’t support Blob, Collection, and sObject, data types, and it doesn’t support bulk operations. After you implement the interface on a class, the class can be referenced only from flows.
-   The annotation supports all data types and bulk operations. After you implement the annotation on a class, the class can be referenced from flows, processes, and the Custom Invocable Actions REST API endpoint.
-   Legacy Apex actions aren’t supported in auto-layout in Flow Builder. Legacy Apex actions are only available to be added in free-form in Flow Builder. Existing actions can be edited in both auto-layout and free-form mode.
-   You can customize how invocable actions created with `@InvocableMethod` appear in Flow Builder by using the InvocableActionExtension metadata file. Control parameter order, add picklists, create custom headers, and build partial custom property editors.


-   **[PluginDescribeResult.InputParameter Constructors](#plugindescriberesultinputparameter-constructors)**  

-   **[PluginDescribeResult.InputParameter Properties](#plugindescriberesultinputparameter-properties)**  


## PluginDescribeResult.InputParameter Constructors

The following are constructors for `PluginDescribeResult.InputParameter`.

-   **[PluginDescribeResult.InputParameter(name, description, parameterType, required)](#plugindescriberesultinputparametername-description-parametertype-required)**  


    Creates a new instance of the `Process.PluginDescribeResult.InputParameter` class using the specified name, description, parameter type, and required option.

-   **[PluginDescribeResult.InputParameter(name, parameterType, required)](#plugindescriberesultinputparametername-parametertype-required)**  


    Creates a new instance of the `Process.PluginDescribeResult.InputParameter` class using the specified name, parameter type, and required option.


### PluginDescribeResult.InputParameter(name, description, parameterType, required)

Creates a new instance of the `Process.PluginDescribeResult.InputParameter` class using the specified name, description, parameter type, and required option.

#### Signature

`public PluginDescribeResult.InputParameter(String name, String description, Process.PluginDescribeResult.ParameterType parameterType, Boolean required)`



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

-   **_required_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class) Set to `true`

    for required and `false` otherwise.


### PluginDescribeResult.InputParameter(name, parameterType, required)

Creates a new instance of the `Process.PluginDescribeResult.InputParameter` class using the specified name, parameter type, and required option.

#### Signature

`public PluginDescribeResult.InputParameter(String name, Process.PluginDescribeResult.ParameterType parameterType, Boolean required)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Unique name of the plug-in.

-   **_parameterType_**:

    Type: Process.PluginDescribeResult.ParameterType

    The data type of the input parameter.

-   **_required_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class) Set to `true`

    for required and `false` otherwise.


## PluginDescribeResult.InputParameter Properties

The following are properties for `PluginDescribeResult.InputParameter`.

-   **[Description](#description)**  


    This optional field describes the purpose of the plug-in.

-   **[Name](#name)**  


    Unique name of the plug-in.

-   **[ParameterType](#parametertype)**  


    The data type of the input parameter.

-   **[Required](#required)**  


    Set to `true` for required and `false` otherwise.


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

The data type of the input parameter.

#### Signature

`public Process.PluginDescribeResult.ParameterType ParameterType {get; set;}`



#### Property Value

Type: [Process.PluginDescribeResult.ParameterType](https://developer.salesforce.com/docs/platform/apex-ref/references/plugindescriberesult-parametertype/apex-enum-process-plugindescriberesult-parametertype.md)

### Required

Set to `true` for required and `false` otherwise.

#### Signature

`public Boolean Required {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

