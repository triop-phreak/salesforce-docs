---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c7bdbc66c8081b6b60e32864abd64c99c0f4ea8cd4af213ca298042e950198c
title: DynamicPickList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-visualeditor/dynamicpicklist/apex-class-visualeditor-dynamicpicklist.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-visualeditor-dynamicpicklist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f2a854003fe9db1041bbab71bac4dd626895ae8967b5ec5084ec0cf21b83ddc
products:
  - Salesforce Platform
---

# DynamicPickList Class

An abstract class, used to display the values of a picklist in a Lightning component on a Lightning page.

## Namespace

[VisualEditor](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-visualeditor.md#visualeditor-namespace)

## Usage

To use this class as the datasource of a picklist in a Lightning component, it must be extended by a custom Apex class and then that class must be called in the component’s design file.

## Example

Here’s an example of a custom Apex class extending the `VisualEditor.DynamicPickList` class.


```apex
global with sharing class MyCustomPickList extends VisualEditor.DynamicPickList{
    
    global override VisualEditor.DataRow getDefaultValue(){
        VisualEditor.DataRow defaultValue = new VisualEditor.DataRow('red', 'RED');
        return defaultValue;
    }
    global override VisualEditor.DynamicPickListRows getValues() {
        VisualEditor.DataRow value1 = new VisualEditor.DataRow('red', 'RED');
        VisualEditor.DataRow value2 = new VisualEditor.DataRow('yellow', 'YELLOW');
        VisualEditor.DynamicPickListRows  myValues = new VisualEditor.DynamicPickListRows();
        myValues.addRow(value1);
        myValues.addRow(value2);
        return myValues;
    }
}
```

Here’s an example of how the custom Apex class gets called in a design file so that the picklist appears in the Lightning component.


```xml
<design:component>
        <design:attribute name="property1" datasource="apex://MyCustomPickList"/>
</design:component>
```

-   **[DynamicPickList Methods](#dynamicpicklist-methods)**  


## DynamicPickList Methods

The following are methods for `DynamicPickList`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `VisualEditor.DynamicPicklist` object.

-   **[getDefaultValue()](#getdefaultvalue)**  


    Returns the picklist item that is set as the default value for the picklist.

-   **[getLabel(attributeValue)](#getlabelattributevalue)**  


    Returns the user-facing label for a specified picklist value.

-   **[getValues()](#getvalues)**  


    Returns the list of picklist item values.

-   **[isValid(attributeValue)](#isvalidattributevalue)**  


    Returns the valid state of the picklist item’s value. A picklist value is considered valid if it’s a part of any `VisualEditor.DataRow` in the `VisualEditor.DynamicPickListRows` returned by `getValues()`.


### clone()

Makes a duplicate copy of the `VisualEditor.DynamicPicklist` object.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

### getDefaultValue()

Returns the picklist item that is set as the default value for the picklist.

#### Signature

`public VisualEditor.DataRow getDefaultValue()`



#### Return Value

Type: [VisualEditor.DataRow](https://developer.salesforce.com/docs/platform/apex-ref/references/datarow/apex-class-visualeditor-datarow.md#datarow-class)

### getLabel(attributeValue)

Returns the user-facing label for a specified picklist value.

#### Signature

`public String getLabel(Object attributeValue)`



#### Parameters

-   **_attributeValue_**: Type: Object The value of the picklist item.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValues()

Returns the list of picklist item values.

#### Signature

`public VisualEditor.DynamicPickListRows getValues()`



#### Return Value

Type: [VisualEditor.DynamicPickListRows](https://developer.salesforce.com/docs/platform/apex-ref/references/dynamicpicklistrows/apex-class-visualeditor-dynamicpicklistrows.md#dynamicpicklistrows-class)

### isValid(attributeValue)

Returns the valid state of the picklist item’s value. A picklist value is considered valid if it’s a part of any `VisualEditor.DataRow` in the `VisualEditor.DynamicPickListRows` returned by `getValues()`.

#### Signature

`public Boolean isValid(Object attributeValue)`



#### Parameters

-   **_attributeValue_**: Type: Object The value of the picklist item.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

