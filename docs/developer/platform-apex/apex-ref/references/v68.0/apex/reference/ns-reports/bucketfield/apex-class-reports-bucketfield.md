---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25f9f6223b76e816593949c022a16cf8590b1147638e89b59c44f8dca361ea86
title: BucketField Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/bucketfield/apex-class-reports-bucketfield.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-bucketfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35ef1b168070c8a875b655e2b4da2e6107be0f6d80194ced0b31191020f169ea
products:
  - Salesforce Platform
---

# BucketField Class

Contains methods and constructors to work with information about a bucket field, including bucket type, name, and bucketed values.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[BucketField Constructors](#bucketfield-constructors)**  

-   **[BucketField Methods](#bucketfield-methods)**  


## BucketField Constructors

The following are constructors for `BucketField`.

-   **[BucketField(bucketType, devloperName, label, nullTreatedAsZero, otherBucketLabel, sourceColumnName, values)](#bucketfieldbuckettype-devlopername-label-nulltreatedaszero-otherbucketlabel-sourcecolumnname-values)**  


    Creates an instance of the `Reports.BucketField` class using the specified parameters.

-   **[BucketField()](#bucketfield)**  


    Creates an instance of the `Reports.BucketField` class. You can then set values by using the class’s `set` methods.


### BucketField(bucketType, devloperName, label, nullTreatedAsZero, otherBucketLabel, sourceColumnName, values)

Creates an instance of the `Reports.BucketField` class using the specified parameters.

#### Signature

`public BucketField(Reports.BucketType bucketType, String devloperName, String label, Boolean nullTreatedAsZero, String otherBucketLabel, String sourceColumnName, List<Reports.BucketFieldValue> values)`



#### Parameters

-   **_bucketType_**:

    Type: [Reports.BucketType](https://developer.salesforce.com/docs/platform/apex-ref/references/buckettype/apex-enum-reports-buckettype.md#buckettype-enum)

    The type of bucket.

-   **_devloperName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    API

    name of the bucket.

-   **_label_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    User-facing

    name of the bucket.

-   **_nullTreatedAsZero_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    Specifies whether null values are converted to zero (`true`) or not (`false`).

-   **_otherBucketLabel_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the fields grouped as `Other` (in buckets of `BucketType` `PICKLIST`).

-   **_sourceColumnName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the bucketed field.

-   **_values_**:

    Type: List\<[Reports.BucketType](https://developer.salesforce.com/docs/platform/apex-ref/references/buckettype/apex-enum-reports-buckettype.md#buckettype-enum)\>

    Types of the values included in the bucket.


### BucketField()

Creates an instance of the `Reports.BucketField` class. You can then set values by using the class’s `set` methods.

#### Signature

`public BucketField()`



## BucketField Methods

The following are methods for `BucketField`.

-   **[getBucketType()](#getbuckettype)**  


    Returns the bucket type.

-   **[getDevloperName()](#getdevlopername)**  


    Returns the bucket’s API name.

-   **[getLabel()](#getlabel)**  


    Returns the user-facing name of the bucket.

-   **[getNullTreatedAsZero()](#getnulltreatedaszero)**  


    Returns `true` if null values are converted to the number zero, otherwise returns `false`.

-   **[getOtherBucketLabel()](#getotherbucketlabel)**  


    Returns the name of fields grouped as `Other` in buckets of type `PICKLIST`.

-   **[getSourceColumnName()](#getsourcecolumnname)**  


    Returns the API name of the bucketed field.

-   **[getValues()](#getvalues)**  


    Returns the report values grouped by the bucket field.

-   **[setBucketType(value)](#setbuckettypevalue)**  


    Sets the `BucketType` of the bucket.

-   **[setBucketType(bucketType)](#setbuckettypebuckettype)**  


    Sets the `BucketType` of the bucket.

-   **[setDevloperName(devloperName)](#setdevlopernamedevlopername)**  


    Sets the API name of the bucket.

-   **[setLabel(label)](#setlabellabel)**  


    Sets the user-facing name of the bucket.

-   **[setNullTreatedAsZero(nullTreatedAsZero)](#setnulltreatedaszeronulltreatedaszero)**  


    Specifies whether null values in the bucket are converted to zero (`true`) or not (`false`).

-   **[setOtherBucketLabel(otherBucketLabel)](#setotherbucketlabelotherbucketlabel)**  


    Sets the name of the fields grouped as `Other` (in buckets of `BucketType` `PICKLIST`).

-   **[setSourceColumnName(sourceColumnName)](#setsourcecolumnnamesourcecolumnname)**  


    Specifies the name of the bucketed field.

-   **[setValues(values)](#setvaluesvalues)**  


    Specifies which type of values are included in the bucket.

-   **[toString()](#tostring)**  


    Returns a string.


### getBucketType()

Returns the bucket type.

#### Signature

`public Reports.BucketType getBucketType()`



#### Return Value

Type: [Reports.BucketType](https://developer.salesforce.com/docs/platform/apex-ref/references/buckettype/apex-enum-reports-buckettype.md#buckettype-enum)

### getDevloperName()

Returns the bucket’s API name.

#### Signature

`public String getDevloperName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLabel()

Returns the user-facing name of the bucket.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getNullTreatedAsZero()

Returns `true` if null values are converted to the number zero, otherwise returns `false`.

#### Signature

`public Boolean getNullTreatedAsZero()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### getOtherBucketLabel()

Returns the name of fields grouped as `Other` in buckets of type `PICKLIST`.

#### Signature

`public String getOtherBucketLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getSourceColumnName()

Returns the API name of the bucketed field.

#### Signature

`public String getSourceColumnName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValues()

Returns the report values grouped by the bucket field.

#### Signature

`public List<Reports.BucketFieldValue> getValues()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.BucketFieldValue](https://developer.salesforce.com/docs/platform/apex-ref/references/bucketfieldvalue/apex-class-reports-bucketfieldvalue.md#bucketfieldvalue-class)>

### setBucketType(value)

Sets the `BucketType` of the bucket.

#### Signature

`public void setBucketType(String value)`



#### Parameters

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    See

    the [Reports.BucketType](https://developer.salesforce.com/docs/platform/apex-ref/references/buckettype/apex-enum-reports-buckettype.md#buckettype-enum) enum for valid values.


#### Return Value

Type: void

### setBucketType(bucketType)

Sets the `BucketType` of the bucket.

#### Signature

`public void setBucketType(Reports.BucketType bucketType)`



#### Parameters

-   **_bucketType_**:

    Type: [Reports.BucketType](https://developer.salesforce.com/docs/platform/apex-ref/references/buckettype/apex-enum-reports-buckettype.md#buckettype-enum)


#### Return Value

Type: void

### setDevloperName(devloperName)

Sets the API name of the bucket.

#### Signature

`public void setDevloperName(String devloperName)`



#### Parameters

-   **_devloperName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The API name to assign to the bucket.


#### Return Value

Type: void

### setLabel(label)

Sets the user-facing name of the bucket.

#### Signature

`public void setLabel(String label)`



#### Parameters

-   **_label_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setNullTreatedAsZero(nullTreatedAsZero)

Specifies whether null values in the bucket are converted to zero (`true`) or not (`false`).

#### Signature

`public void setNullTreatedAsZero(Boolean nullTreatedAsZero)`



#### Parameters

-   **_nullTreatedAsZero_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: void

### setOtherBucketLabel(otherBucketLabel)

Sets the name of the fields grouped as `Other` (in buckets of `BucketType` `PICKLIST`).

#### Signature

`public void setOtherBucketLabel(String otherBucketLabel)`



#### Parameters

-   **_otherBucketLabel_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setSourceColumnName(sourceColumnName)

Specifies the name of the bucketed field.

#### Signature

`public void setSourceColumnName(String sourceColumnName)`



#### Parameters

-   **_sourceColumnName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setValues(values)

Specifies which type of values are included in the bucket.

#### Signature

`public void setValues(List<Reports.BucketFieldValue> values)`



#### Parameters

-   **_values_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.BucketFieldValue](https://developer.salesforce.com/docs/platform/apex-ref/references/bucketfieldvalue/apex-class-reports-bucketfieldvalue.md#bucketfieldvalue-class)\>


#### Return Value

Type: void

### toString()

Returns a string.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

