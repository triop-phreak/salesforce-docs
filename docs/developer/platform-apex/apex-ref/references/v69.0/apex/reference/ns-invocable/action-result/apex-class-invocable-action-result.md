---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0f69723594f8a6eb221dbc15e10a9971b1bee24bcacdb11c6af0b6adf48f92d
title: Action.Result Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-invocable/action-result/apex-class-invocable-action-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-invocable-action-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5af3c28e3b45fb7fb230e262c2551b5cf0f5a9c57b5563061ac86bcb5e360a9d
products:
  - Salesforce Platform
---

# Action.Result Class

Contains methods to retrieve results from invocable actions called from Apex code.

## Namespace

[Invocable](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-invocable.md)

-   **[Action.Result Methods](#actionresult-methods)**  


## Action.Result Methods

The methods are for `Action.Result`.

-   **[clone()](#clone)**  


    Creates a copy of the `Invocable.Action.Result`.

-   **[getAction()](#getaction)**  


    Gets the invocable action that was invoked and caused a result to be returned.

-   **[getErrors()](#geterrors)**  


    Gets a list of errors that were returned by an invocable action.

-   **[getInvocationParameters()](#getinvocationparameters)**  


    Gets a list of the parameter values set for an invocable action. This method returns a list that contains the input parameter values for each invocation of an action. Each map in the list contains a key for the name of each input parameter.

-   **[getOutputParameters()](#getoutputparameters)**  


    Gets a list of the parameter values returned by an invocable action. This method returns a list that contains the result for each invocation of an action. Each map in the list contains a key for the name of each output parameter.

-   **[isSuccess()](#issuccess)**  


    Determines if an invocable action ran without errors.


### `clone()`

Creates a copy of the `Invocable.Action.Result`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

### `getAction()`

Gets the invocable action that was invoked and caused a result to be returned.

#### Signature

`public Invocable.Action getAction()`



#### Return Value

Type: [Invocable.Action](https://developer.salesforce.com/docs/platform/apex-ref/references/action/apex-class-invocable-action.md#action-class)

### `getErrors()`

Gets a list of errors that were returned by an invocable action.

#### Signature

`public List<Invocable.Action.Error> getErrors()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\<[Invocable.Action.Error](https://developer.salesforce.com/docs/platform/apex-ref/references/action-error/apex-class-invocable-action-error.md#actionerror-class)>

### `getInvocationParameters()`

Gets a list of the parameter values set for an invocable action. This method returns a list that contains the input parameter values for each invocation of an action. Each map in the list contains a key for the name of each input parameter.

#### Signature

`public Map<String,Object> getInvocationParameters()`



#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),Object>

### `getOutputParameters()`

Gets a list of the parameter values returned by an invocable action. This method returns a list that contains the result for each invocation of an action. Each map in the list contains a key for the name of each output parameter.

#### Signature

`public Map<String,Object> getOutputParameters()`



#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),Object>

### `isSuccess()`

Determines if an invocable action ran without errors.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

This method returns `true` if the invocable action ran successfully.

