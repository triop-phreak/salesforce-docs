---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c9ffe2559ca7d411ae25055bd3f9eea96217805bb3b47f641bd9eae28498d10
title: DynamicPickListRows Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-visualeditor/dynamicpicklistrows/apex-class-visualeditor-dynamicpicklistrows.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-visualeditor-dynamicpicklistrows.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fee792f0d9a7e499552aefeaeb383e047650ca7e5f9a39bcda4be43a96803c1
products:
  - Salesforce Platform
---

# DynamicPickListRows Class

Contains a list of picklist items in a Lightning component on a Lightning page.

## Namespace

[VisualEditor](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-visualeditor.md#visualeditor-namespace)

-   **[DynamicPickListRows Constructors](#dynamicpicklistrows-constructors)**  

-   **[DynamicPickListRows Methods](#dynamicpicklistrows-methods)**  


## DynamicPickListRows Constructors

The following are constructors for `DynamicPickListRows`.

-   **[DynamicPickListRows(rows, containsAllRows)](#dynamicpicklistrowsrows-containsallrows)**  


    Creates an instance of the `VisualEditor.DynamicPickListRows` class using the specified parameters.

-   **[DynamicPickListRows(rows)](#dynamicpicklistrowsrows)**  


    Creates an instance of the `VisualEditor.DynamicPickListRows` class using the specified parameter.

-   **[DynamicPickListRows()](#dynamicpicklistrows)**  


    Creates an instance of the `VisualEditor.DynamicPickListRows` class. You can then add rows by using the class’s `addRow` or `addAllRows` methods.


### DynamicPickListRows(rows, containsAllRows)

Creates an instance of the `VisualEditor.DynamicPickListRows` class using the specified parameters.

#### Signature

`public DynamicPickListRows(List<VisualEditor.DataRow> rows, Boolean containsAllRows)`



#### Parameters

-   **_rows_**: Type: List [VisualEditor.DataRow](https://developer.salesforce.com/docs/platform/apex-ref/references/datarow/apex-class-visualeditor-datarow.md#datarow-class) List of picklist items.
-   **_containsAllRows_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class) Indicates if all values of the picklist are included in a type-ahead search query (true) or only those values initially displayed when the list is clicked on (false). A picklist in a Lightning component can display only the first 200 values of a list. If _containsAllRows_ is set to false, when a user does a type-ahead search to find values in the picklist, the search will only look at those first 200 values that were displayed, not the complete set of picklist values.

### DynamicPickListRows(rows)

Creates an instance of the `VisualEditor.DynamicPickListRows` class using the specified parameter.

#### Signature

`public DynamicPickListRows(List<VisualEditor.DataRow> rows)`



#### Parameters

-   **_rows_**: Type: List [VisualEditor.DataRow](https://developer.salesforce.com/docs/platform/apex-ref/references/datarow/apex-class-visualeditor-datarow.md#datarow-class) List of picklist rows.

### DynamicPickListRows()

Creates an instance of the `VisualEditor.DynamicPickListRows` class. You can then add rows by using the class’s `addRow` or `addAllRows` methods.

#### Signature

`public DynamicPickListRows()`



## DynamicPickListRows Methods

The following are methods for `DynamicPickListRows`.

-   **[addAllRows(rows)](#addallrowsrows)**  


    Adds a list of picklist items to a dynamic picklist rendered in a Lightning component on a Lightning page.

-   **[addRow(row)](#addrowrow)**  


    Adds a single picklist item to a dynamic picklist rendered in a Lightning component on a Lightning page.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `VisualEditor.DynamicPickListRows` object.

-   **[containsAllRows()](#containsallrows)**  


    Returns a Boolean value indicating whether all values of the picklist are included when a user does a type-ahead search query (true) or only those values initially displayed when the list is clicked on (false).

-   **[get(i)](#geti)**  


    Returns a picklist element stored at the specified index.

-   **[getDataRows()](#getdatarows)**  


    Returns a list of picklist items.

-   **[setContainsAllRows(containsAllRows)](#setcontainsallrowscontainsallrows)**  


    Sets the value indicating whether all values of the picklist are included when a user does a type-ahead search query (true) or only those values initially displayed when the list is clicked on (false).

-   **[size()](#size)**  


    Returns the size of the list of `VisualEditor.DynamicPickListRows`.

-   **[sort()](#sort)**  


    Sorts the list of `VisualEditor.DynamicPickListRows`.


### addAllRows(rows)

Adds a list of picklist items to a dynamic picklist rendered in a Lightning component on a Lightning page.

#### Signature

`public void addAllRows(List<VisualEditor.DataRow> rows)`



#### Parameters

-   **_rows_**: Type: List [VisualEditor.DataRow](https://developer.salesforce.com/docs/platform/apex-ref/references/datarow/apex-class-visualeditor-datarow.md#datarow-class) List of picklist items.

#### Return Value

Type: void

### addRow(row)

Adds a single picklist item to a dynamic picklist rendered in a Lightning component on a Lightning page.

#### Signature

`public void addRow(VisualEditor.DataRow row)`



#### Parameters

-   **_row_**: Type: [VisualEditor.DataRow](https://developer.salesforce.com/docs/platform/apex-ref/references/datarow/apex-class-visualeditor-datarow.md#datarow-class) A single picklist item.

#### Return Value

Type: void

### clone()

Makes a duplicate copy of the `VisualEditor.DynamicPickListRows` object.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

### containsAllRows()

Returns a Boolean value indicating whether all values of the picklist are included when a user does a type-ahead search query (true) or only those values initially displayed when the list is clicked on (false).

#### Signature

`public Boolean containsAllRows()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

A picklist in a Lightning component can display only the first 200 values of a list. If _containsAllRows_ is set to false, when a user does a type-ahead search to find values in the picklist, the search will only look at those first 200 values that were displayed, not the complete set of picklist values.

### get(i)

Returns a picklist element stored at the specified index.

#### Signature

`public VisualEditor.DataRow get(Integer i)`



#### Parameters

-   **_i_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class) The index.

#### Return Value

Type: [VisualEditor.DataRow](https://developer.salesforce.com/docs/platform/apex-ref/references/datarow/apex-class-visualeditor-datarow.md#datarow-class)

### getDataRows()

Returns a list of picklist items.

#### Signature

`public List<VisualEditor.DataRow> getDataRows()`



#### Return Value

Type: List [VisualEditor.DataRow](https://developer.salesforce.com/docs/platform/apex-ref/references/datarow/apex-class-visualeditor-datarow.md#datarow-class)

### setContainsAllRows(containsAllRows)

Sets the value indicating whether all values of the picklist are included when a user does a type-ahead search query (true) or only those values initially displayed when the list is clicked on (false).

#### Signature

`public void setContainsAllRows(Boolean containsAllRows)`



#### Parameters

-   **_containsAllRows_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class) Indicates if all values of the picklist are included in a type-ahead search query (true) or only those values initially displayed when the list is clicked on (false). A picklist in a Lightning component can display only the first 200 values of a list. If _containsAllRows_ is set to false, when a user does a type-ahead search to find values in the picklist, the search will only look at those first 200 values that were displayed, not the complete set of picklist values.

#### Return Value

Type: void

### size()

Returns the size of the list of `VisualEditor.DynamicPickListRows`.

#### Signature

`public Integer size()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### sort()

Sorts the list of `VisualEditor.DynamicPickListRows`.

#### Signature

`public void sort()`



#### Return Value

Type: void

