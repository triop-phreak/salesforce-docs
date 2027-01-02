---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c3ea08b5dba0d93659598fc878251cea035ac2a7f2c02ca548df8bbfc454854
title: Action.OutputParameter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-invocable/action-outputparameter/apex-class-invocable-action-outputparameter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-invocable-action-outputparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fa21714a40a1d90426abe0bce86c6620516b0a3578b6df5575492f0fce91e5b
products:
  - Salesforce Platform
---

# Action.OutputParameter Class

Contains methods about metadata returned by invocable actions.

## Namespace

[Invocable](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-invocable.md)

## Example


```apex
Invocable.Action action = Invocable.Action.createStandardAction('otherActionName');
List<Invocable.Action.DescribeResult> results = action.getDescribe();

for (Invocable.Action.DescribeResult result : results) {
    for (Invocable.Action.InputParameter input : result.getInputs()) {
        List<Invocable.Action.AdditionalAttribute> attrs = input.getAdditionalAttributes();
        if (attrs != null) {
            for (Invocable.Action.AdditionalAttribute attr : attrs) {
                System.debug('Attribute: ' + attr.getName());
                System.debug('Data Type: ' + attr.getDataType());

                // Handle collection vs single value
                if (attr.getIsCollection()) {
                    if (attr.getDataType() == 'STRING') {
                        List<String> stringValues = attr.getValueAsStringList();
                        System.debug('String Values: ' + stringValues);
                    }
                } else {
                    System.debug('Value: ' + attr.getValue());
                }
            }
        }
    }
}

```

-   **[Action.OutputParameter Methods](#actionoutputparameter-methods)**  


## Action.OutputParameter Methods

The following are methods for `Action.OutputParameter`.

-   **[getAdditionalAttributes()](#getadditionalattributes)**  


    Gets a list of additional attributes for an invocable action output parameter.

-   **[getApexClass()](#getapexclass)**  


    Gets the Apex class name of an output parameter for an invocable action.

-   **[getDescription()](#getdescription)**  


    Gets the description of an output parameter of an invocable action.

-   **[getLabel()](#getlabel)**  


    Gets the label of an output parameter of an invocable action.

-   **[getMaxOccurs()](#getmaxoccurs)**  


    Gets the maximum number of occurrences for an output parameter of an invocable action.

-   **[getName()](#getname)**  


    Gets the name of an output parameter of an invocable action.

-   **[getPicklistValues()](#getpicklistvalues)**  


    Gets a list of picklist values for an output parameter of an invocable action.

-   **[getSObjectType()](#getsobjecttype)**  


    Gets the sObject type of an output parameter of an invocable action.

-   **[getType()](#gettype)**  


    Gets the data type of an output parameter of an invocable action.


### `getAdditionalAttributes()`

Gets a list of additional attributes for an invocable action output parameter.

#### Signature

`public List<Invocable.Action.AdditionalAttribute> getAdditionalAttributes()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Invocable.Action.AdditionalAttribute](https://developer.salesforce.com/docs/platform/apex-ref/references/action-additionalattribute/apex-class-invocable-action-additionalattribute.md#actionadditionalattribute-class)>

### `getApexClass()`

Gets the Apex class name of an output parameter for an invocable action.

#### Signature

`public String getApexClass()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Apex class name of the output parameter of the invocable action.

### `getDescription()`

Gets the description of an output parameter of an invocable action.

#### Signature

`public String getDescription()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Description of the output parameter of the invocable action.

### `getLabel()`

Gets the label of an output parameter of an invocable action.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Label of the output parameter of the invocable action.

### `getMaxOccurs()`

Gets the maximum number of occurrences for an output parameter of an invocable action.

#### Signature

`public Integer getMaxOccurs()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

Maximum number of occurrences for the output parameter of the invocable action. If occurrences are unbounded, returns -1.

### `getName()`

Gets the name of an output parameter of an invocable action.

#### Signature

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Name of the output parameter of the invocable action.

### `getPicklistValues()`

Gets a list of picklist values for an output parameter of an invocable action.

#### Signature

`public List<Invocable.Action.PicklistValue> getPicklistValues()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Invocable.Action.PicklistValue](https://developer.salesforce.com/docs/platform/apex-ref/references/action-picklistvalue/apex-class-invocable-action-picklistvalue.md#actionpicklistvalue-class)>

### `getSObjectType()`

Gets the sObject type of an output parameter of an invocable action.

#### Signature

`public String getSObjectType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

SObject type of the output parameter of the invocable action.

### `getType()`

Gets the data type of an output parameter of an invocable action.

#### Signature

`public String getType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Data type of the output parameter of the invocable action.

