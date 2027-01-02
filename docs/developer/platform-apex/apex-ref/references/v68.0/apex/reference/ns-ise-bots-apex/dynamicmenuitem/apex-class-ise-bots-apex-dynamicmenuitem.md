---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f8dbad1847985e4ba4593a7b929cc2fefb49249c1267c1821145716c9f28203
title: DynamicMenuItem Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-ise-bots-apex/dynamicmenuitem/apex-class-ise-bots-apex-dynamicmenuitem.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-ise-bots-apex-dynamicmenuitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4ef24dc6f90fbc76f84e1b0b3869b393b3606468863df4a821f1a7594033a4e
products:
  - Salesforce Platform
---

# DynamicMenuItem Class

Contains properties to define and hold the details for a single dynamic menu item Each item contains information related to an object, such as identifiers, labels, summaries, and sorting logic. It enables bots to present context-aware and user-relevant choices dynamically during conversations. .

## Namespace

[ise_bots_apex](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-ise-bots-apex.md)

-   **[DynamicMenuItem Properties](#dynamicmenuitem-properties)**  


    Learn more about the properties available with the DynamicMenuItem class.


## DynamicMenuItem Properties

Learn more about the properties available with the DynamicMenuItem class.

The `DynamicMenuItem` class includes these properties.

-   **[EntityId](#entityid)**  


    API name representing the ID field of the related Salesforce object.

-   **[EntityIdValue](#entityidvalue)**  


    The ID value retrieved at run time for the associated object.

-   **[EntityName](#entityname)**  


    API name or label of the object being referenced, for example Case, Contact, or a custom object such as Service__c.

-   **[EntityNameValue](#entitynamevalue)**  


    The name of the specific object instance.

-   **[Label](#label)**  


    The label used to define how the item must be displayed in the bot menu.

-   **[LabelValue](#labelvalue)**  


    The value of the label displayed to the user for the menu item at run time.

-   **[SummaryTextWithFormula](#summarytextwithformula)**  


    A formula or a string of text that defines the structure of the summary text displayed for the item. This formula is used to construct a dynamic summary for the user after they make a selection.

-   **[SummaryTextWithFormulaValue](#summarytextwithformulavalue)**  


    The summary string based on the formula and object data.

-   **[sortByDate](#sortbydate)**  


    The API name of a date or date/time field on the object that's used to sort the dynamic menu items.

-   **[sortByDateValue](#sortbydatevalue)**  


    The DateTime value used at run time to sort the menu items chronologically.


### `EntityId`

API name representing the ID field of the related Salesforce object.

#### Signature

`public String EntityId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `EntityIdValue`

The ID value retrieved at run time for the associated object.

#### Signature

`public String EntityIdValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `EntityName`

API name or label of the object being referenced, for example Case, Contact, or a custom object such as Service__c.

#### Signature

`public String EntityName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `EntityNameValue`

The name of the specific object instance.

#### Signature

`public String EntityNameValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `Label`

The label used to define how the item must be displayed in the bot menu.

#### Signature

`public String Label {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `LabelValue`

The value of the label displayed to the user for the menu item at run time.

#### Signature

`public String LabelValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `SummaryTextWithFormula`

A formula or a string of text that defines the structure of the summary text displayed for the item. This formula is used to construct a dynamic summary for the user after they make a selection.

#### Signature

`public String SummaryTextWithFormula {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `SummaryTextWithFormulaValue`

The summary string based on the formula and object data.

#### Signature

`public String SummaryTextWithFormulaValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `sortByDate`

The API name of a date or date/time field on the object that's used to sort the dynamic menu items.

#### Signature

`public Date sortByDate {get; set;}`



#### Property Value

Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/date/apex-methods-system-date.md#date-class)

### `sortByDateValue`

The DateTime value used at run time to sort the menu items chronologically.

#### Signature

`public Date sortByDateValue {get; set;}`



#### Property Value

Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/date/apex-methods-system-date.md#date-class)

