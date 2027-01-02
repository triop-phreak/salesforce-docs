---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 809b86adee3f27d01f56dad0341936f1f28ffe2c04f1dabf13788ee4f0ea23df
title: DesignTimePageContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-visualeditor/designtimepagecontext/apex-class-visualeditor-designtimepagecontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-visualeditor-designtimepagecontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 712f7c091a594cf3f7e101cd384bd1916471ecaaa9eb7fe1d341ea747fe93169
products:
  - Salesforce Platform
---

# DesignTimePageContext Class

A class that provides context information about a Lightning page. It can be used to help define the values of a picklist in a Lightning component on a Lightning page based on the page’s type and the object with which it’s associated.

## Namespace

[VisualEditor](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-visualeditor.md#visualeditor-namespace)

## Usage

To use this class, create a parameterized constructor in the custom Apex class that extends `VisualEditor.DynamicPickList`.

## Example

Here’s an example of a custom Apex class extending the `VisualEditor.DynamicPickList` class. It includes `VisualEditor.DesignTimePageContext` to define a picklist value that is available only if the page type is `HomePage`.


```apex
global with sharing class MyCustomPickList extends VisualEditor.DynamicPickList{
    VisualEditor.DesignTimePageContext context;

    global MyCustomPickList(VisualEditor.DesignTimePageContext context) {
       this.context = context;
    }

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

        if (context.pageType == 'HomePage') {
            VisualEditor.DataRow value3 = new VisualEditor.DataRow('purple', 'PURPLE');
            myValues.addRow(value3);
        }

        return myValues;
    }
}
```

-   **[DesignTimePageContext Properties](#designtimepagecontext-properties)**  

-   **[DesignTimePageContext Methods](#designtimepagecontext-methods)**  


## DesignTimePageContext Properties

The following are properties for `DesignTimePageContext`.

-   **[entityName](#entityname)**  


    The API name of the sObject that a Lightning page is associated with, such as Account, Contact, or Custom_object__c. `entityName` is available only for object pages, and not all Lightning pages are associated with objects.

-   **[pageType](#pagetype)**  


    The type of Lightning page, such as `HomePage`, `AppPage`, or `RecordPage`.


### `entityName`

The API name of the sObject that a Lightning page is associated with, such as Account, Contact, or Custom_object__c. `entityName` is available only for object pages, and not all Lightning pages are associated with objects.

#### Signature

`public String entityName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### pageType

The type of Lightning page, such as `HomePage`, `AppPage`, or `RecordPage`.

#### Signature

`public String pageType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## DesignTimePageContext Methods

The following are methods for `DesignTimePageContext`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `VisualEditor.DesignTimePageContext` object.


### clone()

Makes a duplicate copy of the `VisualEditor.DesignTimePageContext` object.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

