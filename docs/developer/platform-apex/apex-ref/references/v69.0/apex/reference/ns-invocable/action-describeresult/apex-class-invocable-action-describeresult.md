---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b31e3dfc2a88a23a80a599d89b19b816b24767df05882243dedc1271c9be9a2
title: Action.DescribeResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-invocable/action-describeresult/apex-class-invocable-action-describeresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-invocable-action-describeresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eafa390cfe1347e3bde9c295e13c11a1ca64ee778e64fb6d2c251e9052ddd009
products:
  - Salesforce Platform
---

# Action.DescribeResult Class

Contains methods to get metadata about invocable actions.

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

-   **[Action.DescribeResult Methods](#actiondescriberesult-methods)**  


## Action.DescribeResult Methods

The following are methods for `Action.DescribeResult`.

-   **[getAction()](#getaction)**  


    Gets the invocable action that was invoked and caused a result to be returned.

-   **[getAllowsTransactionControl()](#getallowstransactioncontrol)**  


    Indicates whether the invocable action allows transaction control.

-   **[getCapabilityTypes()](#getcapabilitytypes)**  


    Gets the capability types supported by an invocable action.

-   **[getCategory()](#getcategory)**  


    Gets the category of an invocable action.

-   **[getConfigurationEditor()](#getconfigurationeditor)**  


    Gets the type of an invocable action.

-   **[getDescription()](#getdescription)**  


    Gets the description of an invocable action.

-   **[getGenericTypes()](#getgenerictypes)**  


    Gets a list of the generic types defined for an invocable action.

-   **[getHasCallout()](#gethascallout)**  


    Indicates whether an invocable action makes external callouts.

-   **[getHasSystemGeneratedOutput()](#gethassystemgeneratedoutput)**  


    Indicates whether an invocable action is a standard invocable action.

-   **[getIconId()](#geticonid)**  


    Gets the icon ID for an invocable action.

-   **[getIconName()](#geticonname)**  


    Gets the icon name for an invocable action.

-   **[getInputs()](#getinputs)**  


    Gets a list of input parameters for an invocable action.

-   **[getLabel()](#getlabel)**  


    Gets the type of an invocable action.

-   **[getMethodDescription()](#getmethoddescription)**  


    Gets the description of an invocable action method.

-   **[getMethodLabel()](#getmethodlabel)**  


    Gets the label of an invocable action method.

-   **[getMethodName()](#getmethodname)**  


    Gets the name of an invocable action method.

-   **[getName()](#getname)**  


    Gets the name of an invocable action.

-   **[getOutputs()](#getoutputs)**  


    Gets a list of output parameters for an invocable action.

-   **[getTargetEntityName()](#gettargetentityname)**  


    Gets the target entity name for an invocable action.

-   **[getType()](#gettype)**  


    Gets the type of an invocable action.


### `getAction()`

Gets the invocable action that was invoked and caused a result to be returned.

#### Signature

`public Invocable.Action getAction()`



#### Return Value

Type: [Invocable.Action](https://developer.salesforce.com/docs/platform/apex-ref/references/action/apex-class-invocable-action.md#action-class)

### `getAllowsTransactionControl()`

Indicates whether the invocable action allows transaction control.

#### Signature

`public Boolean getAllowsTransactionControl()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

This method returns `true` if the invocable action allows transaction control.

### `getCapabilityTypes()`

Gets the capability types supported by an invocable action.

#### Signature

`public List<String> getCapabilityTypes()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

List of capability type identifiers of the invocable action.

### `getCategory()`

Gets the category of an invocable action.

#### Signature

`public String getCategory()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Category of the invocable action.

### `getConfigurationEditor()`

Gets the type of an invocable action.

#### Signature

`public String getConfigurationEditor()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Configuration editor identifier of the invocable action.

### `getDescription()`

Gets the description of an invocable action.

#### Signature

`public String getDescription()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Description of the invocable action.

### `getGenericTypes()`

Gets a list of the generic types defined for an invocable action.

#### Signature

`public List<Invocable.Action.GenericType> getGenericTypes()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Invocable.Action.GenericType](https://developer.salesforce.com/docs/platform/apex-ref/references/action-generictype/apex-class-invocable-action-generictype.md#actiongenerictype-class)>

### `getHasCallout()`

Indicates whether an invocable action makes external callouts.

#### Signature

`public Boolean getHasCallout()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

This method returns `true` if the invocable action makes external callouts.

### `getHasSystemGeneratedOutput()`

Indicates whether an invocable action is a standard invocable action.

#### Signature

`public Boolean getHasSystemGeneratedOutput()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

This method returns `true` if the invocable action has system-generated output.

### `getIconId()`

Gets the icon ID for an invocable action.

#### Signature

`public String getIconId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Icon ID of the invocable action.

### `getIconName()`

Gets the icon name for an invocable action.

#### Signature

`public String getIconName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Icon name for the invocable action.

### `getInputs()`

Gets a list of input parameters for an invocable action.

#### Signature

`public List<Invocable.Action.InputParameter> getInputs()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Invocable.Action.InputParameter](https://developer.salesforce.com/docs/platform/apex-ref/references/action-inputparameter/apex-class-invocable-action-inputparameter.md#actioninputparameter-class)>

### `getLabel()`

Gets the type of an invocable action.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Label of the invocable action.

### `getMethodDescription()`

Gets the description of an invocable action method.

#### Signature

`public String getMethodDescription()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Describe of the invocable action method.

### `getMethodLabel()`

Gets the label of an invocable action method.

#### Signature

`public String getMethodLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Label of the invocable action method.

### `getMethodName()`

Gets the name of an invocable action method.

#### Signature

`public String getMethodName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Name of the invocable action method.

### `getName()`

Gets the name of an invocable action.

#### Signature

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Name of the invocable action.

### `getOutputs()`

Gets a list of output parameters for an invocable action.

#### Signature

`public List<Invocable.Action.OutputParameter> getOutputs()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Invocable.Action.OutputParameter](https://developer.salesforce.com/docs/platform/apex-ref/references/action-outputparameter/apex-class-invocable-action-outputparameter.md#actionoutputparameter-class)>

### `getTargetEntityName()`

Gets the target entity name for an invocable action.

#### Signature

`public String getTargetEntityName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Target entity name of the invocable action.

### `getType()`

Gets the type of an invocable action.

#### Signature

`public String getType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Type of the invocable action.

