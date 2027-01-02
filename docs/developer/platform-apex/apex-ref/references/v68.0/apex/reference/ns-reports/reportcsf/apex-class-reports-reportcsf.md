---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04a3da1cfa1977465377549ff36824218fc32fb67e925a3683a377476ef9423a
title: ReportCsf Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/reportcsf/apex-class-reports-reportcsf.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportcsf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9dafc43d3057dca54731943cf1d087a2d2aac4982e49d7f6fea36896b1da670
products:
  - Salesforce Platform
---

# ReportCsf Class

Contains methods and constructors for working with information about a custom summary formula (CSF).

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[ReportCsf Constructors](#reportcsf-constructors)**  

-   **[ReportCsf Methods](#reportcsf-methods)**  


## ReportCsf Constructors

The following are constructors for `ReportCsf`.

-   **[ReportCsf(label, description, formulaType, decimalPlaces, downGroup, downGroupType, acrossGroup, acrossGroupType, formula)](#reportcsflabel-description-formulatype-decimalplaces-downgroup-downgrouptype-acrossgroup-acrossgrouptype-formula)**  


    Creates an instance of the `Reports.ReportCsf` class using the specified parameters.

-   **[ReportCsf()](#reportcsf)**  


    Creates an instance of the `Reports.ReportCsf` class. You can then set values by using the class’s `set` methods.


### ReportCsf(label, description, formulaType, decimalPlaces, downGroup, downGroupType, acrossGroup, acrossGroupType, formula)

Creates an instance of the `Reports.ReportCsf` class using the specified parameters.

#### Signature

`public ReportCsf(String label, String description, Reports.FormulaType formulaType, Integer decimalPlaces, String downGroup, Reports.CsfGroupType downGroupType, String acrossGroup, Reports.CsfGroupType acrossGroupType, String formula)`



#### Parameters

-   **_label_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The user-facing name of the custom summary formula.

-   **_description_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The user-facing description of the custom summary formula.

-   **_formulaType_**:

    Type: [Reports.FormulaType](https://developer.salesforce.com/docs/platform/apex-ref/references/formulatype/apex-enum-reports-formulatype.md#formulatype-enum)

    The format of the numbers in the custom summary formula.

-   **_decimalPlaces_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    The number of decimal places to include in numbers.

-   **_downGroup_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The name of a row grouping when the `downGroupType` is `CUSTOM`; `null` otherwise.

-   **_downGroupType_**:

    Type: [Reports.CsfGroupType](https://developer.salesforce.com/docs/platform/apex-ref/references/csfgrouptype/apex-enum-reports-csfgrouptype.md#csfgrouptype-enum)

    Where to display

    the aggregate of the custom summary formula.

-   **_acrossGroup_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The name of a column grouping when the `accrossGroupType` is `CUSTOM`; `null` otherwise.

-   **_acrossGroupType_**:

    Type: [Reports.CsfGroupType](https://developer.salesforce.com/docs/platform/apex-ref/references/csfgrouptype/apex-enum-reports-csfgrouptype.md#csfgrouptype-enum)

    Where to display

    the aggregate of the custom summary formula.

-   **_formula_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The operations performed on values in the custom summary formula.


### ReportCsf()

Creates an instance of the `Reports.ReportCsf` class. You can then set values by using the class’s `set` methods.

#### Signature

`public ReportCsf()`



## ReportCsf Methods

The following are methods for `ReportCsf`.

-   **[getAcrossGroup()](#getacrossgroup)**  


    Returns the name of a column grouping when the `acrossGroupType` is `CUSTOM`. Otherwise, returns `null`.

-   **[getAcrossGroupType()](#getacrossgrouptype)**  


    Returns where to display the aggregate.

-   **[getDecimalPlaces()](#getdecimalplaces)**  


    Returns the number of decimal places that numbers in the custom summary formula have.

-   **[getDescription()](#getdescription)**  


    Returns the user-facing description of a custom summary formula.

-   **[getDownGroup()](#getdowngroup)**  


    Returns the name of a row grouping when the `downGroupType` is `CUSTOM`. Otherwise, returns `null`.

-   **[getDownGroupType()](#getdowngrouptype)**  


    Returns where to display the aggregate of the custom summary formula.

-   **[getFormula()](#getformula)**  


    Returns the operations performed on values in the custom summary formula.

-   **[getFormulaType()](#getformulatype)**  


    Returns the formula type.

-   **[getLabel()](#getlabel)**  


    Returns the user-facing name of the custom summary formula.

-   **[setAcrossGroup(acrossGroup)](#setacrossgroupacrossgroup)**  


    Specifies the column for the across grouping.

-   **[setAcrossGroupType(value)](#setacrossgrouptypevalue)**  


    Sets where to display the aggregate.

-   **[setAcrossGroupType(acrossGroupType)](#setacrossgrouptypeacrossgrouptype)**  


    Sets where to display the aggregate.

-   **[setDecimalPlaces(decimalPlaces)](#setdecimalplacesdecimalplaces)**  


    Sets the number of decimal places in numbers.

-   **[setDescription(description)](#setdescriptiondescription)**  


    Sets the user-facing description of the custom summary formula.

-   **[setDownGroup(downGroup)](#setdowngroupdowngroup)**  


    Sets the name of a row grouping when the `downGroupType` is `CUSTOM`.

-   **[setDownGroupType(value)](#setdowngrouptypevalue)**  


    Sets where to display the aggregate.

-   **[setDownGroupType(downGroupType)](#setdowngrouptypedowngrouptype)**  


    Sets where to display the aggregate.

-   **[setFormula(formula)](#setformulaformula)**  


    Sets the operations to perform on values in the custom summary formula.

-   **[setFormulaType(value)](#setformulatypevalue)**  


    Sets the format of the numbers in the custom summary formula.

-   **[setFormulaType(formulaType)](#setformulatypeformulatype)**  


    Sets the format of numbers used in the custom summary formula.

-   **[setLabel(label)](#setlabellabel)**  


    Sets the user-facing name of the custom summary formula.

-   **[toString()](#tostring)**  


    Returns a string.


### getAcrossGroup()

Returns the name of a column grouping when the `acrossGroupType` is `CUSTOM`. Otherwise, returns `null`.

#### Signature

`public String getAcrossGroup()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getAcrossGroupType()

Returns where to display the aggregate.

#### Signature

`public Reports.CsfGroupType getAcrossGroupType()`



#### Return Value

Type: [Reports.CsfGroupType](https://developer.salesforce.com/docs/platform/apex-ref/references/csfgrouptype/apex-enum-reports-csfgrouptype.md#csfgrouptype-enum)

### getDecimalPlaces()

Returns the number of decimal places that numbers in the custom summary formula have.

#### Signature

`public Integer getDecimalPlaces()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### getDescription()

Returns the user-facing description of a custom summary formula.

#### Signature

`public String getDescription()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getDownGroup()

Returns the name of a row grouping when the `downGroupType` is `CUSTOM`. Otherwise, returns `null`.

#### Signature

`public String getDownGroup()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getDownGroupType()

Returns where to display the aggregate of the custom summary formula.

#### Signature

`public Reports.CsfGroupType getDownGroupType()`



#### Return Value

Type: [Reports.CsfGroupType](https://developer.salesforce.com/docs/platform/apex-ref/references/csfgrouptype/apex-enum-reports-csfgrouptype.md#csfgrouptype-enum)

### getFormula()

Returns the operations performed on values in the custom summary formula.

#### Signature

`public String getFormula()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getFormulaType()

Returns the formula type.

#### Signature

`public Reports.FormulaType getFormulaType()`



#### Return Value

Type: [Reports.FormulaType](https://developer.salesforce.com/docs/platform/apex-ref/references/formulatype/apex-enum-reports-formulatype.md#formulatype-enum)

### getLabel()

Returns the user-facing name of the custom summary formula.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### setAcrossGroup(acrossGroup)

Specifies the column for the across grouping.

#### Signature

`public void setAcrossGroup(String acrossGroup)`



#### Parameters

-   **_acrossGroup_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setAcrossGroupType(value)

Sets where to display the aggregate.

#### Signature

`public void setAcrossGroupType(String value)`



#### Parameters

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    For possible values, see [Reports.CsfGroupType](https://developer.salesforce.com/docs/platform/apex-ref/references/csfgrouptype/apex-enum-reports-csfgrouptype.md#csfgrouptype-enum).


#### Return Value

Type: void

### setAcrossGroupType(acrossGroupType)

Sets where to display the aggregate.

#### Signature

`public void setAcrossGroupType(Reports.CsfGroupType acrossGroupType)`



#### Parameters

-   **_acrossGroupType_**:

    Type: [Reports.CsfGroupType](https://developer.salesforce.com/docs/platform/apex-ref/references/csfgrouptype/apex-enum-reports-csfgrouptype.md#csfgrouptype-enum)


#### Return Value

Type: void

### setDecimalPlaces(decimalPlaces)

Sets the number of decimal places in numbers.

#### Signature

`public void setDecimalPlaces(Integer decimalPlaces)`



#### Parameters

-   **_decimalPlaces_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: void

### setDescription(description)

Sets the user-facing description of the custom summary formula.

#### Signature

`public void setDescription(String description)`



#### Parameters

-   **_description_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setDownGroup(downGroup)

Sets the name of a row grouping when the `downGroupType` is `CUSTOM`.

#### Signature

`public void setDownGroup(String downGroup)`



#### Parameters

-   **_downGroup_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setDownGroupType(value)

Sets where to display the aggregate.

#### Signature

`public void setDownGroupType(String value)`



#### Parameters

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    For valid values, see [Reports.CsfGroupType](https://developer.salesforce.com/docs/platform/apex-ref/references/csfgrouptype/apex-enum-reports-csfgrouptype.md#csfgrouptype-enum).


#### Return Value

Type: void

### setDownGroupType(downGroupType)

Sets where to display the aggregate.

#### Signature

`public void setDownGroupType(Reports.CsfGroupType downGroupType)`



#### Parameters

-   **_downGroupType_**:

    Type: [Reports.CsfGroupType](https://developer.salesforce.com/docs/platform/apex-ref/references/csfgrouptype/apex-enum-reports-csfgrouptype.md#csfgrouptype-enum)


#### Return Value

Type: void

### setFormula(formula)

Sets the operations to perform on values in the custom summary formula.

#### Signature

`public void setFormula(String formula)`



#### Parameters

-   **_formula_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setFormulaType(value)

Sets the format of the numbers in the custom summary formula.

#### Signature

`public void setFormulaType(String value)`



#### Parameters

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    For valid values, see [Reports.FormulaType](https://developer.salesforce.com/docs/platform/apex-ref/references/formulatype/apex-enum-reports-formulatype.md#formulatype-enum).


#### Return Value

Type: void

### setFormulaType(formulaType)

Sets the format of numbers used in the custom summary formula.

#### Signature

`public void setFormulaType(Reports.FormulaType formulaType)`



#### Parameters

-   **_formulaType_**:

    Type: [Reports.FormulaType](https://developer.salesforce.com/docs/platform/apex-ref/references/formulatype/apex-enum-reports-formulatype.md#formulatype-enum)


#### Return Value

Type: void

### setLabel(label)

Sets the user-facing name of the custom summary formula.

#### Signature

`public void setLabel(String label)`



#### Parameters

-   **_label_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### toString()

Returns a string.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

