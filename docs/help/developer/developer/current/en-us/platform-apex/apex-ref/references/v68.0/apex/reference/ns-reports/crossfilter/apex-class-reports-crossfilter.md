---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7cbaf2e80d3c1009c6302ccc5459e7be71d0839766fc05998468b0688d4c429
title: CrossFilter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/crossfilter/apex-class-reports-crossfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-crossfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c124f67e41da652aa810ed469887381ef48179be9e392d7a1e2c564bcfc4675f
products:
  - Salesforce Platform
---

# CrossFilter Class

Contains methods and constructors used to work with information about a cross filter.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[CrossFilter Constructors](#crossfilter-constructors)**  

-   **[CrossFilter Methods](#crossfilter-methods)**  


## CrossFilter Constructors

The following are constructors for `CrossFilter`.

-   **[CrossFilter(criteria, includesObject, primaryEntityField, relatedEntity, relatedEntityJoinField)](#crossfiltercriteria-includesobject-primaryentityfield-relatedentity-relatedentityjoinfield)**  


    Creates an instance of the `Reports.CrossFilter` class using the specified parameters.

-   **[CrossFilter()](#crossfilter)**  


    Creates an instance of the `Reports.CrossFilter` class. You can then set values by using the class’s `set` methods.


### CrossFilter(criteria, includesObject, primaryEntityField, relatedEntity, relatedEntityJoinField)

Creates an instance of the `Reports.CrossFilter` class using the specified parameters.

#### Signature

`public CrossFilter(List<Reports.ReportFilter> criteria, Boolean includesObject, String primaryEntityField, String relatedEntity, String relatedEntityJoinField)`



#### Parameters

-   **_criteria_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.ReportFilter](https://developer.salesforce.com/docs/platform/apex-ref/references/reportfilter/apex-class-reports-reportfilter.md#reportfilter-class)\>

    Information about how to filter the `relatedEntity`. Relates the primary entity with a subset of the `relatedEntity`.

-   **_includesObject_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    Specifies whether objects returned have a relationship with the `relatedEntity` (`true) or not (false).`

-   **_primaryEntityField_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The name of the object on which the cross filter is evaluated.

-   **_relatedEntity_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The name of the object that the `primaryEntityField` is evaluated against—the right-hand side of the cross filter.

-   **_relatedEntityJoinField_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The name of the field used to join the `primaryEntityField` and `relatedEntity`.


### CrossFilter()

Creates an instance of the `Reports.CrossFilter` class. You can then set values by using the class’s `set` methods.

#### Signature

`public CrossFilter()`



## CrossFilter Methods

The following are methods for `CrossFilter`.

-   **[getCriteria()](#getcriteria)**  


    Returns information about how to filter the `relatedEntity`. Describes the subset of the `relatedEntity` which the primary entity is evaluated against.

-   **[getIncludesObject()](#getincludesobject)**  


    Returns `true` if primary object has a relationship with the `relatedEntity`, otherwise returns `false`.

-   **[getPrimaryEntityField()](#getprimaryentityfield)**  


    Returns the name of the object on which the cross filter is evaluated.

-   **[getRelatedEntity()](#getrelatedentity)**  


    Returns name of the object that the `primaryEntityField` is evaluated against—the right-hand side of the cross filter.

-   **[getRelatedEntityJoinField()](#getrelatedentityjoinfield)**  


    Returns the name of the field used to join the `primaryEntityField` and `relatedEntity`.

-   **[setCriteria(criteria)](#setcriteriacriteria)**  


    Specifis how to filter the `relatedEntity`. Relates the primary entity with a subset of the `relatedEntity`.

-   **[setIncludesObject(includesObject)](#setincludesobjectincludesobject)**  


    Specifies whether objects returned have a relationship with the `relatedEntity` (`true`) or not (`false`).

-   **[setPrimaryEntityField(primaryEntityField)](#setprimaryentityfieldprimaryentityfield)**  


    Specifies the name of the object on which the cross filter is evaluated.

-   **[setRelatedEntity(relatedEntity)](#setrelatedentityrelatedentity)**  


    Specifies the name of the object that the `primaryEntityField` is evaluated against—the right-hand side of the cross filter.

-   **[setRelatedEntityJoinField(relatedEntityJoinField)](#setrelatedentityjoinfieldrelatedentityjoinfield)**  


    Specifies the name of the field used to join the `primaryEntityField` and `relatedEntity`.

-   **[toString()](#tostring)**  


    Returns a string.


### getCriteria()

Returns information about how to filter the `relatedEntity`. Describes the subset of the `relatedEntity` which the primary entity is evaluated against.

#### Signature

`public List<Reports.ReportFilter> getCriteria()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.ReportFilter](https://developer.salesforce.com/docs/platform/apex-ref/references/reportfilter/apex-class-reports-reportfilter.md#reportfilter-class)>

### getIncludesObject()

Returns `true` if primary object has a relationship with the `relatedEntity`, otherwise returns `false`.

#### Signature

`public Boolean getIncludesObject()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### getPrimaryEntityField()

Returns the name of the object on which the cross filter is evaluated.

#### Signature

`public String getPrimaryEntityField()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getRelatedEntity()

Returns name of the object that the `primaryEntityField` is evaluated against—the right-hand side of the cross filter.

#### Signature

`public String getRelatedEntity()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getRelatedEntityJoinField()

Returns the name of the field used to join the `primaryEntityField` and `relatedEntity`.

#### Signature

`public String getRelatedEntityJoinField()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### setCriteria(criteria)

Specifis how to filter the `relatedEntity`. Relates the primary entity with a subset of the `relatedEntity`.

#### Signature

`public void setCriteria(List<Reports.ReportFilter> criteria)`



#### Parameters

-   **_criteria_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.ReportFilter](https://developer.salesforce.com/docs/platform/apex-ref/references/reportfilter/apex-class-reports-reportfilter.md#reportfilter-class)\>


#### Return Value

Type: void

### setIncludesObject(includesObject)

Specifies whether objects returned have a relationship with the `relatedEntity` (`true`) or not (`false`).

#### Signature

`public void setIncludesObject(Boolean includesObject)`



#### Parameters

-   **_includesObject_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: void

### setPrimaryEntityField(primaryEntityField)

Specifies the name of the object on which the cross filter is evaluated.

#### Signature

`public void setPrimaryEntityField(String primaryEntityField)`



#### Parameters

-   **_primaryEntityField_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setRelatedEntity(relatedEntity)

Specifies the name of the object that the `primaryEntityField` is evaluated against—the right-hand side of the cross filter.

#### Signature

`public void setRelatedEntity(String relatedEntity)`



#### Parameters

-   **_relatedEntity_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setRelatedEntityJoinField(relatedEntityJoinField)

Specifies the name of the field used to join the `primaryEntityField` and `relatedEntity`.

#### Signature

`public void setRelatedEntityJoinField(String relatedEntityJoinField)`



#### Parameters

-   **_relatedEntityJoinField_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### toString()

Returns a string.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

