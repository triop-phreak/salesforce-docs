---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4dc759917917a42e4b5e684dee5fccff93d3334ef6e379e64e87f12aa48bba90
title: ProjectionNode Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-wave/projectionnode/apex-class-wave-projectionnode.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-wave-projectionnode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bd4085f6e9cfea4d52aa526f0f2e1331fa9bc8cf0e6b0908a38064510397efe
products:
  - Salesforce Platform
---

# ProjectionNode Class

Add aggregate functions to the query, or define an alias.

## Namespace

[wave](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-wave.md#wave-namespace)

## Usage

Refer to the QueryBuilder example.

-   **[ProjectionNode Methods](#projectionnode-methods)**  


## ProjectionNode Methods

The following are methods for `ProjectionNode`.

-   **[sum()](#sum)**  


    Returns the sum of a numeric field.

-   **[avg()](#avg)**  


    Returns the average value of a numeric field.

-   **[min()](#min)**  


    Returns the minimum value of a field.

-   **[max()](#max)**  


    Returns the maximum value of a field.

-   **[count()](#count)**  


    Returns the number of rows that match the query criteria.

-   **[unique()](#unique)**  


    Returns the count of unique values.

-   **[alias(name)](#aliasname)**  


    Define output column names.


### sum()

Returns the sum of a numeric field.

#### Signature

`public wave.ProjectionNode sum()`



#### Return Value

Type: [wave.ProjectionNode](#projectionnode-class)

### avg()

Returns the average value of a numeric field.

#### Signature

`public wave.ProjectionNode avg()`



#### Return Value

Type: [wave.ProjectionNode](#projectionnode-class)

### min()

Returns the minimum value of a field.

#### Signature

`public wave.ProjectionNode min()`



#### Return Value

Type: [wave.ProjectionNode](#projectionnode-class)

### max()

Returns the maximum value of a field.

#### Signature

`public wave.ProjectionNode max()`



#### Return Value

Type: [wave.ProjectionNode](#projectionnode-class)

### count()

Returns the number of rows that match the query criteria.

#### Signature

`public wave.ProjectionNode count()`



#### Return Value

Type: [wave.ProjectionNode](#projectionnode-class)

### unique()

Returns the count of unique values.

#### Signature

`public wave.ProjectionNode unique()`



#### Return Value

Type: [wave.ProjectionNode](#projectionnode-class)

### alias(name)

Define output column names.

#### Signature

`public wave.ProjectionNode alias(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The name to use for this column. For example, this code defines the alias `c`:

    
    ```apex
    Wave.ProjectionNode[] projs = new Wave.ProjectionNode[]{Wave.QueryBuilder.count().alias('c')};
    ```


#### Return Value

Type: [wave.ProjectionNode](#projectionnode-class)

