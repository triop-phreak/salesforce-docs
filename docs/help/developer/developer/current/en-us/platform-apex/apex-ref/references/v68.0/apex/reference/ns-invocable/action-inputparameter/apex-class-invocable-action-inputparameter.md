---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 356fdd1f4516ea1db478a239fb28fd0987b4d833be16b15027ad2ea1a69e36bb
title: Action.InputParameter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-invocable/action-inputparameter/apex-class-invocable-action-inputparameter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-invocable-action-inputparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c02ac4e8c39c6334265ae60970628102e668de2568cba877353bb74dd2dbc98b
products:
  - Salesforce Platform
---

# Action.InputParameter Class

Contains methods to get metadata about input parameters for invocable actions.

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

- **[Action.InputParameter Methods](#actioninputparameter-methods)**

## Action.InputParameter Methods

The following are methods for `Action.InputParameter`.

- **[getAdditionalAttributes()](#getadditionalattributes)**


    Gets a list of additional attributes for an invocable action input parameter.

- **[getApexClass()](#getapexclass)**


    Gets the Apex class name of an input parameter for an invocable action.

- **[getByteLength()](#getbytelength)**


    Gets the maximum byte length of an input parameter of an invocable action.

- **[getConfiguration()](#getconfiguration)**


    Indicates whether an input parameter of an invocable action is a configuration parameter.

- **[getDefaultValue()](#getdefaultvalue)**


    Gets the default value for an input parameter of an invocable action.

- **[getDescription()](#getdescription)**


    Gets the description of an input parameter of an invocable action.

- **[getLabel()](#getlabel)**


    Gets the label of an input parameter of an invocable action.

- **[getMaxOccurs()](#getmaxoccurs)**


    Gets the maximum number of occurrences for an input parameter of an invocable action.

- **[getName()](#getname)**


    Gets the name of an input parameter of an invocable action.

- **[getPicklistValues()](#getpicklistvalues)**


    Gets a list of picklist values for an input parameter of an invocable action.

- **[getPlaceholderText()](#getplaceholdertext)**


    Gets the placeholder text of an input parameter of an invocable action.

- **[getRequired()](#getrequired)**


    Indicates whether an input parameter of an invocable action is required.

- **[getSObjectType()](#getsobjecttype)**


    Gets the sObject type of an input parameter of an invocable action.

- **[getSetupReferenceType()](#getsetupreferencetype)**


    Gets the setup reference types of an input parameter of an invocable action.

- **[getToolingType()](#gettoolingtype)**


    Gets the tooling type of and input parameter of an invocable action.

- **[getType()](#gettype)**


    Gets the data type of an input parameter of an invocable action.

### `getAdditionalAttributes()`

Gets a list of additional attributes for an invocable action input parameter.

#### Signature

`public List<Invocable.Action.AdditionalAttribute> getAdditionalAttributes()`


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Invocable.Action.AdditionalAttribute](https://developer.salesforce.com/docs/platform/apex-ref/references/action-additionalattribute/apex-class-invocable-action-additionalattribute.md#actionadditionalattribute-class)>

### `getApexClass()`

Gets the Apex class name of an input parameter for an invocable action.

#### Signature

`public String getApexClass()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Apex class name of the input parameter of the invocable action.

### `getByteLength()`

Gets the maximum byte length of an input parameter of an invocable action.

#### Signature

`public Integer getByteLength()`


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

Maximum byte length of the input parameter of the invocable action.

### `getConfiguration()`

Indicates whether an input parameter of an invocable action is a configuration parameter.

#### Signature

`public Boolean getConfiguration()`


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

This method returns `true` if the input parameter of the invocable action is a configuration parameter.

### `getDefaultValue()`

Gets the default value for an input parameter of an invocable action.

#### Signature

`public Object getDefaultValue()`


#### Return Value

Type: Object

The default value, or null if no default is defined.

### `getDescription()`

Gets the description of an input parameter of an invocable action.

#### Signature

`public String getDescription()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Description of the input parameter of the invocable action.

### `getLabel()`

Gets the label of an input parameter of an invocable action.

#### Signature

`public String getLabel()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Label of the input parameter of the invocable action.

### `getMaxOccurs()`

Gets the maximum number of occurrences for an input parameter of an invocable action.

#### Signature

`public Integer getMaxOccurs()`


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

Maximum number of occurrences for the input parameter of the invocable action. If occurrences are unbounded, returns -1.

### `getName()`

Gets the name of an input parameter of an invocable action.

#### Signature

`public String getName()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Name of the input parameter of the invocable action.

### `getPicklistValues()`

Gets a list of picklist values for an input parameter of an invocable action.

#### Signature

`public List<Invocable.Action.PicklistValue> getPicklistValues()`


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Invocable.Action.PicklistValue](https://developer.salesforce.com/docs/platform/apex-ref/references/action-picklistvalue/apex-class-invocable-action-picklistvalue.md#actionpicklistvalue-class)>

### `getPlaceholderText()`

Gets the placeholder text of an input parameter of an invocable action.

#### Signature

`public String getPlaceholderText()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Placeholder text of the input parameter of the invocable action.

### `getRequired()`

Indicates whether an input parameter of an invocable action is required.

#### Signature

`public Boolean getRequired()`


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

This method returns `true` if the input parameter of the invocable action is required.

### `getSObjectType()`

Gets the sObject type of an input parameter of an invocable action.

#### Signature

`public String getSObjectType()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

SObject type of the input parameter of the invocable action.

### `getSetupReferenceType()`

Gets the setup reference types of an input parameter of an invocable action.

#### Signature

`public List<String> getSetupReferenceType()`


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

List of setup reference type identifiers of the input parameter of the invocable action.

### `getToolingType()`

Gets the tooling type of and input parameter of an invocable action.

#### Signature

`public String getToolingType()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Tooling type of the input parameter of the invocable action.

### `getType()`

Gets the data type of an input parameter of an invocable action.

#### Signature

`public String getType()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Data type of the input parameter of the invocable action.
