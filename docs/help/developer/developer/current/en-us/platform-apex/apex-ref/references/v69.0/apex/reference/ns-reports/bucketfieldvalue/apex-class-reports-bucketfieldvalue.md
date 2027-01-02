---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d951937d2bf5aa9c3dd3d349f5ac408c248eab0f74f6b20085a8b4cc50d7b942
title: BucketFieldValue Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/bucketfieldvalue/apex-class-reports-bucketfieldvalue.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-bucketfieldvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fff971d0243e6543c222b4008ca53eff9f14d4d06bda7c8027cd30f1d88c7c5
products:
  - Salesforce Platform
---

# BucketFieldValue Class

Contains information about the report values included in a bucket field.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[BucketFieldValue Constructors](#bucketfieldvalue-constructors)**  

-   **[BucketFieldValue Methods](#bucketfieldvalue-methods)**  


## BucketFieldValue Constructors

The following are constructors for `BucketFieldValue`.

-   **[BucketFieldValue(label, sourceDimensionValues, rangeUpperBound)](#bucketfieldvaluelabel-sourcedimensionvalues-rangeupperbound)**  


    Creates an instance of the `Reports.BucketFieldValue` class using the specified parameters.

-   **[BucketFieldValue()](#bucketfieldvalue)**  


    Creates an instance of the `Reports.BucketFieldValue` class. You can then set values by using the class’s `set` methods.


### BucketFieldValue(label, sourceDimensionValues, rangeUpperBound)

Creates an instance of the `Reports.BucketFieldValue` class using the specified parameters.

#### Signature

`public BucketFieldValue(String label, List<String> sourceDimensionValues, Double rangeUpperBound)`



#### Parameters

-   **_label_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The user-facing name of the bucket.

-   **_sourceDimensionValues_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    A list of the values from the source field included in this bucket category (in buckets of type `PICKLIST` and buckets of type `TEXT`).

-   **_rangeUpperBound_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The greatest range limit under which values are included in this bucket category (in buckets of type `NUMBER`).


### BucketFieldValue()

Creates an instance of the `Reports.BucketFieldValue` class. You can then set values by using the class’s `set` methods.

#### Signature

`public BucketFieldValue()`



## BucketFieldValue Methods

The following are methods for `BucketFieldValue`.

-   **[getLabel()](#getlabel)**  


    Returns the user-facing name of the bucket category.

-   **[getRangeUpperBound()](#getrangeupperbound)**  


    Returns the greatest range limit under which values are included in this bucket category (in buckets of type `NUMBER`).

-   **[getSourceDimensionValues()](#getsourcedimensionvalues)**  


    Returns a list of the values from the source field included in this bucket category (in buckets of type `PICKLIST` and buckets of type `TEXT`).

-   **[setLabel(label)](#setlabellabel)**  


    Set the user-facing name of the bucket category.

-   **[setRangeUpperBound(rangeUpperBound)](#setrangeupperboundrangeupperbound)**  


    Sets the greatest limit of a range under which values are included in this bucket category (in buckets of type `NUMBER`).

-   **[setSourceDimensionValues(sourceDimensionValues)](#setsourcedimensionvaluessourcedimensionvalues)**  


    Specifies the values from the source field included in this bucket category (in buckets of type `PICKLIST` and buckets of type `TEXT`).

-   **[toString()](#tostring)**  


    Returns a string.


### getLabel()

Returns the user-facing name of the bucket category.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getRangeUpperBound()

Returns the greatest range limit under which values are included in this bucket category (in buckets of type `NUMBER`).

#### Signature

`public Double getRangeUpperBound()`



#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### getSourceDimensionValues()

Returns a list of the values from the source field included in this bucket category (in buckets of type `PICKLIST` and buckets of type `TEXT`).

#### Signature

`public List<String> getSourceDimensionValues()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### setLabel(label)

Set the user-facing name of the bucket category.

#### Signature

`public void setLabel(String label)`



#### Parameters

-   **_label_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setRangeUpperBound(rangeUpperBound)

Sets the greatest limit of a range under which values are included in this bucket category (in buckets of type `NUMBER`).

#### Signature

`public void setRangeUpperBound(Double rangeUpperBound)`



#### Parameters

-   **_rangeUpperBound_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)


#### Return Value

Type: void

### setSourceDimensionValues(sourceDimensionValues)

Specifies the values from the source field included in this bucket category (in buckets of type `PICKLIST` and buckets of type `TEXT`).

#### Signature

`public void setSourceDimensionValues(List<String> sourceDimensionValues)`



#### Parameters

-   **_sourceDimensionValues_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>


#### Return Value

Type: void

### toString()

Returns a string.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

