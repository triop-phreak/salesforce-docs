---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d42ab7fdc30f16fe3a345e830e36bea26d608bfbddf58f6e3a6620cc5ff054c9
title: Action Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-invocable/action/apex-class-invocable-action.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-invocable-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a09c2f5818c0dd9f49ec09ca2e0fea1c9416398849f8fe3220ecf62484d78f78
products:
  - Salesforce Platform
---

# Action Class

Contains methods to create, update, and retrieve information about invocable actions.

## Namespace

[Invocable](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-invocable.md)

## Usage

The `getDescribe()` method returns detailed metadata about an invocable action, including its inputs, outputs, and configuration. Because this method retrieves comprehensive describe information, it can have performance implications. Use `getDescribe()` judiciously, especially in performance-sensitive contexts such as loops or frequently executed code paths.

When calling `createStandardAction()` or `createCustomAction()`, the version parameter is optional. If you don't specify a version, the base version of the action is used.

## Example


```apex
// Create an action and get its metadata
Invocable.Action action = Invocable.Action.createStandardAction('someActionName');
List<Invocable.Action.DescribeResult> describeResults = action.getDescribe();

for (Invocable.Action.DescribeResult dr : describeResults) {
    System.debug('Action Name: ' + dr.getName());
    System.debug('Action Label: ' + dr.getLabel());
    System.debug('Description: ' + dr.getDescription());
    System.debug('Has Callout: ' + dr.getHasCallout());

    // Access input parameters
    if (dr.getInputs() != null) {
        for (Invocable.Action.InputParameter input : dr.getInputs()) {
            System.debug('Input: ' + input.getName() + ' (' + input.getType() + ')');
            System.debug('Required: ' + input.getRequired());
            System.debug('Description: ' + input.getDescription());
        }
    }

    // Access output parameters
    if (dr.getOutputs() != null) {
        for (Invocable.Action.OutputParameter output : dr.getOutputs()) {
            System.debug('Output: ' + output.getName() + ' (' + output.getType() + ')');
        }
    }
}

```

-   **[Action Methods](#action-methods)**  


**See Also**  


-   [*Apex Developer Guide*: InvocableMethod Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-invocablemethod.html)
-   [*Salesforce Help*: Launch a Flow from Apex](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_apex_invoke_a_flow_from_apex.htm)

## Action Methods

These methods are for `Action`.

-   **[addInvocation()](#addinvocation)**  


    Creates an empty invocation in preparation for calling an invocable action. After you create the invocation, you can add parameters to the invocation.

-   **[clearInvocations()](#clearinvocations)**  


    Clears the existing invocations from the action.

-   **[clone()](#clone)**  


    Creates a copy of the `Invocable.Action`.

-   **[createCustomAction(type, namespace, name, version)](#createcustomactiontype-namespace-name-version)**  


    Creates a wrapper for the specified version of a custom invocable action in a specified package namespace.

-   **[createCustomAction(type, namespace, name)](#createcustomactiontype-namespace-name)**  


    Creates a wrapper for a custom invocable action in a specified package namespace.

-   **[createCustomAction(type, name)](#createcustomactiontype-name)**  


    Creates a wrapper for a custom invocable action.

-   **[createStandardAction(type, version)](#createstandardactiontype-version)**  


    Creates a wrapper for a standard invocable action.

-   **[createStandardAction(type)](#createstandardactiontype)**  


    Creates a wrapper for a standard invocable action.

-   **[getDescribe()](#getdescribe)**  


    Gets metadata related to an invocable action.

-   **[getName()](#getname)**  


    Gets the name of an invocable action.

-   **[getNamespace()](#getnamespace)**  


    Gets the namespace of a custom invocable action.

-   **[getType()](#gettype)**  


    Gets the type of an invocable action.

-   **[getVersion()](#getversion)**  


    Gets the version of an invocable action.

-   **[invoke()](#invoke)**  


    Invokes an invocable action from Apex code.

-   **[isStandard()](#isstandard)**  


    Determines whether an invocable action is a standard invocable action.

-   **[setInvocationParameter(parameterName, parameterValue)](#setinvocationparameterparametername-parametervalue)**  


    Sets a value for an invocable action parameter.

-   **[setInvocations(invocations)](#setinvocationsinvocations)**  


    Initializes the invocations for an action from a pre-existing list of invocations.


### `addInvocation()`

Creates an empty invocation in preparation for calling an invocable action. After you create the invocation, you can add parameters to the invocation.

#### Signature

`public Invocable.Action addInvocation()`



#### Return Value

Type: [Invocable.Action](#action-class)

### `clearInvocations()`

Clears the existing invocations from the action.

#### Signature

`public Invocable.Action clearInvocations()`



#### Return Value

Type: [Invocable.Action](#action-class)

### `clone()`

Creates a copy of the `Invocable.Action`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

### `createCustomAction(type, namespace, name, version)`

Creates a wrapper for the specified version of a custom invocable action in a specified package namespace.

#### Signature

`public static Invocable.Action createCustomAction(String type, String namespace, String name, String version)`



#### Parameters

-   **_type_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Type of invocable action.

-   **_namespace_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Namespace where the invocable action is located.

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name for the custom invocable action.

-   **_version_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Version of the invocable action.


#### Return Value

Type: [Invocable.Action](#action-class)

### `createCustomAction(type, namespace, name)`

Creates a wrapper for a custom invocable action in a specified package namespace.

#### Signature

`public static Invocable.Action createCustomAction(String type, String namespace, String name)`



#### Parameters

-   **_type_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Type of invocable action.

-   **_namespace_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Namespace where the invocable action is located.

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name

    for the custom invocable action.


#### Return Value

Type: [Invocable.Action](#action-class)

### `createCustomAction(type, name)`

Creates a wrapper for a custom invocable action.

#### Signature

`public static Invocable.Action createCustomAction(String type, String name)`



#### Parameters

-   **_type_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Type of invocable action.

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name

    for the custom invocable action.


#### Return Value

Type: [Invocable.Action](#action-class)

### `createStandardAction(type, version)`

Creates a wrapper for a standard invocable action.

#### Signature

`public static Invocable.Action createStandardAction(String type, String version)`



#### Parameters

-   **_type_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Type of invocable action.

-   **_version_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Version of the invocable action.


#### Return Value

Type: [Invocable.Action](#action-class)

### `createStandardAction(type)`

Creates a wrapper for a standard invocable action.

#### Signature

`public static Invocable.Action createStandardAction(String type)`



#### Parameters

-   **_type_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Type of invocable action.


#### Return Value

Type: [Invocable.Action](#action-class)

### `getDescribe()`

Gets metadata related to an invocable action.

#### Signature

`public List<Invocable.Action.DescribeResult> getDescribe()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Invocable.Action.DescribeResult](https://developer.salesforce.com/docs/platform/apex-ref/references/action-describeresult/apex-class-invocable-action-describeresult.md#actiondescriberesult-class)>

### `getName()`

Gets the name of an invocable action.

#### Signature

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Name of the invocable action.

### `getNamespace()`

Gets the namespace of a custom invocable action.

#### Signature

`public String getNamespace()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Namespace of the custom invocable action.

### `getType()`

Gets the type of an invocable action.

#### Signature

`public String getType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Type of invocable action.

### `getVersion()`

Gets the version of an invocable action.

#### Signature

`public String getVersion()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Version of the invocable action.

### `invoke()`

Invokes an invocable action from Apex code.

#### Signature

`public List<Invocable.Action.Result> invoke()`



#### Return Value

Type: List\<[Invocable.Action.Result](https://developer.salesforce.com/docs/platform/apex-ref/references/action-result/apex-class-invocable-action-result.md#actionresult-class)>

### `isStandard()`

Determines whether an invocable action is a standard invocable action.

#### Signature

`public Boolean isStandard()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

This method returns `true` if the invocable action is a standard invocable action.

### `setInvocationParameter(parameterName, parameterValue)`

Sets a value for an invocable action parameter.

#### Signature

`public Invocable.Action setInvocationParameter(String parameterName, Object parameterValue)`



#### Parameters

-   **_parameterName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the invocable action parameter to set.

-   **_parameterValue_**:

    Type: Object

    Value to set the invocable action parameter to.


#### Return Value

Type: [Invocable.Action](#action-class)

### `setInvocations(invocations)`

Initializes the invocations for an action from a pre-existing list of invocations.

#### Signature

`public Invocable.Action setInvocations(List<Map<String,ANY>> invocations)`



#### Parameters

-   **_invocations_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),ANY\>\>

    List of invocations for the invocable action.


#### Return Value

Type: [Invocable.Action](#action-class)

