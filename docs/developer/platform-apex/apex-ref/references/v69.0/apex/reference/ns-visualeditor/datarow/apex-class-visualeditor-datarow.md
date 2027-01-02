---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2399c229885b46201e27c631a1c7f5db7eb7fbbe14502cbb358ad55c0baeb009
title: DataRow Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-visualeditor/datarow/apex-class-visualeditor-datarow.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-visualeditor-datarow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0691d6418e6d839003f2f3ae384c2911d3630af4fafbb82bffc7b8fd1047c1c9
products:
  - Salesforce Platform
---

# DataRow Class

Contains information about one item in a picklist used in a Lightning component on a Lightning page.

## Namespace

[VisualEditor](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-visualeditor.md#visualeditor-namespace)

-   **[DataRow Constructors](#datarow-constructors)**  

-   **[DataRow Methods](#datarow-methods)**  


## DataRow Constructors

The following are constructors for `DataRow`.

-   **[DataRow(label, value, selected)](#datarowlabel-value-selected)**  


    Creates an instance of the `VisualEditor.DataRow` class using the specified label, value, and selected option.

-   **[DataRow(label, value)](#datarowlabel-value)**  


    Creates an instance of the `VisualEditor.DataRow` class using the specified label and value.


### DataRow(label, value, selected)

Creates an instance of the `VisualEditor.DataRow` class using the specified label, value, and selected option.

#### Signature

`public DataRow(String label, Object value, Boolean selected)`



#### Parameters

-   **_label_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) User-facing label for the picklist item.
-   **_value_**: Type: Object The value of the picklist item.
-   **_selected_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class) Specifies whether the picklist item is selected (`true`) or not (`false`).

### DataRow(label, value)

Creates an instance of the `VisualEditor.DataRow` class using the specified label and value.

#### Signature

`public DataRow(String label, Object value)`



#### Parameters

-   **_label_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) User-facing label for the picklist item.
-   **_value_**: Type: Object The value of the picklist item.

## DataRow Methods

The following are methods for `DataRow`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `VisualEditor.DataRow` object.

-   **[compareTo(o)](#comparetoo)**  


    Compares the current `VisualEditor.DataRow` object to the specified one. Returns an integer value that is the result of the comparison.

-   **[getLabel()](#getlabel)**  


    Returns the user-facing label of the picklist item.

-   **[getValue()](#getvalue)**  


    Returns the value of the picklist item.

-   **[isSelected()](#isselected)**  


    Returns the state of the picklist item, indicating whether it’s selected or not.


### clone()

Makes a duplicate copy of the `VisualEditor.DataRow` object.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

### compareTo(o)

Compares the current `VisualEditor.DataRow` object to the specified one. Returns an integer value that is the result of the comparison.

#### Signature

`public Integer compareTo(VisualEditor.DataRow o)`



#### Parameters

-   **_o_**: Type: [VisualEditor.DataRow](#datarow-class) A single item in a picklist.

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

Returns one of the following values:

-   Zero if the current package version is equal to the specified package version
-   An integer value greater than zero if the current package version is greater than the specified package version
-   An integer value less than zero if the current package version is less than the specified package version

### getLabel()

Returns the user-facing label of the picklist item.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValue()

Returns the value of the picklist item.

#### Signature

`public Object getValue()`



#### Return Value

Type: Object

### isSelected()

Returns the state of the picklist item, indicating whether it’s selected or not.

#### Signature

`public Boolean isSelected()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

