---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8425d92ec6eb9d5c12b60a2166fbb79a1554db2f5c1e018c15bdfa7c0f000f9c
title: Action.PicklistValue Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-invocable/action-picklistvalue/apex-class-invocable-action-picklistvalue.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-invocable-action-picklistvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb89f07e8ae4aa14fef1171477b64de866af0387686a2e902e989414a93a71f7
products:
  - Salesforce Platform
---

# Action.PicklistValue Class

Contains methods to get metadata about a single value in a picklist used by invocable action parameters.

## Namespace

[Invocable](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-invocable.md)

## Example


```apex
Invocable.Action action = Invocable.Action.createStandardAction('anotherActionName');
List<Invocable.Action.DescribeResult> describeResults = action.getDescribe();

for (Invocable.Action.DescribeResult dr : describeResults) {
    for (Invocable.Action.InputParameter input : dr.getInputs()) {
        List<Invocable.Action.PicklistValue> picklistValues = input.getPicklistValues();
        if (picklistValues != null) {
            for (Invocable.Action.PicklistValue plv : picklistValues) {
                System.debug('Label: ' + plv.getLabel());
                System.debug('Value: ' + plv.getValue());
                System.debug('Is Default: ' + plv.getDefaultValue());
                System.debug('Is Active: ' + plv.getActive());
            }
        }
    }
}

```

-   **[Action.PicklistValue Methods](#actionpicklistvalue-methods)**  


## Action.PicklistValue Methods

The following are methods for `Action.PicklistValue`.

-   **[getActive()](#getactive)**  


    Indicates whether a picklist value used by an invocable action parameter is active.

-   **[getDefaultValue()](#getdefaultvalue)**  


    Indicates whether a picklist value used by an invocable action parameter is the default value.

-   **[getLabel()](#getlabel)**  


    Gets the label of a picklist value used by an invocable action parameter.

-   **[getValidFor()](#getvalidfor)**  


    Gets the valid-for dependency information for a picklist value used by an invocable action parameter.

-   **[getValue()](#getvalue)**  


    Gets the API value of a picklist option used by an invocable action parameter.


### `getActive()`

Indicates whether a picklist value used by an invocable action parameter is active.

#### Signature

`public Boolean getActive()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

This method returns `true` if the picklist value for the invocable action parameter is active.

### `getDefaultValue()`

Indicates whether a picklist value used by an invocable action parameter is the default value.

#### Signature

`public Boolean getDefaultValue()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

This method returns `true` if the picklist value used by the invocable action parameter is the default value.

### `getLabel()`

Gets the label of a picklist value used by an invocable action parameter.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Label of the picklist value used by the invocable action parameter.

### `getValidFor()`

Gets the valid-for dependency information for a picklist value used by an invocable action parameter.

#### Signature

`public String getValidFor()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Valid-for dependency string of the picklist value used by the invocable action parameter, or null if no dependencies exist.

### `getValue()`

Gets the API value of a picklist option used by an invocable action parameter.

#### Signature

`public String getValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

API value of the picklist option used by the invocable action parameter.

