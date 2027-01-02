---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e68ee3691829dd04d9ea5e9b78bc8e50249ba6fc6017942a6e4cd9d49b42f686
title: Action.Error Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-invocable/action-error/apex-class-invocable-action-error.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-invocable-action-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b6828e79ab7f4d9a105961ccc5d3435a1ea60deafb20edaf0a82ffd473601b8
products:
  - Salesforce Platform
---

# Action.Error Class

Contains methods to retrieve errors returned by invocable actions.

## Namespace

[Invocable](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-invocable.md)

-   **[Action.Error Methods](#actionerror-methods)**  


## Action.Error Methods

These methods are for `Action.Error`.

-   **[clone()](#clone)**  


    Creates a copy of the `Invocable.Action.Error`.

-   **[getCode()](#getcode)**  


    Gets the error code returned by an invocable action.

-   **[getMessage()](#getmessage)**  


    Gets the error message returned by an invocable action.


### `clone()`

Creates a copy of the `Invocable.Action.Error`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

### `getCode()`

Gets the error code returned by an invocable action.

#### Signature

`public String getCode()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getMessage()`

Gets the error message returned by an invocable action.

#### Signature

`public String getMessage()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

