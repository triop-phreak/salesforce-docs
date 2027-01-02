---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33f18e30fcc6a84201612bb6d967bb1f265813d29c704d32b3a68831b3591a0d
title: QueryNode Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-wave/querynode/apex-class-wave-querynode.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-wave-querynode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e6e41b5971e1542ebdb03a403142f41885e60a8aaa328d02abab116b859d2ab
products:
  - Salesforce Platform
---

# QueryNode Class

Define each node of the query - such as projection, groups, order, filters. Execute the query.

## Namespace

wave

## Usage

Refer to the QueryBuilder example.

-   **[QueryNode Methods](#querynode-methods)**  


## QueryNode Methods

The following are methods for `QueryNode`.

-   **[build(streamName)](#buildstreamname)**  


    Build the query string represented by this QueryNode and assign it to a stream name.

-   **[foreach(projections)](#foreachprojections)**  


    Applies a set of expressions to every row in a dataset. This action is often referred to as projection.

-   **[group(groups)](#groupgroups)**  


    Groups matched records (group by specific dataset attributes).

-   **[group()](#group)**  


    Groups matched records (group by all).

-   **[order(orders)](#orderorders)**  


    Sorts in ascending or descending order on one or more fields.

-   **[cap(cap)](#capcap)**  


    Limits the number of results that are returned.

-   **[filter(filterCondition)](#filterfiltercondition)**  


    Selects rows from a dataset based on a filter condition (a predicate).

-   **[filter(filterConditions)](#filterfilterconditions)**  


    Selects rows from a dataset based on multiple filter conditions (predicates).

-   **[execute(streamName)](#executestreamname)**  


    Execute the query and return rows as JSON.


### build(streamName)

Build the query string represented by this QueryNode and assign it to a stream name.

#### Signature

`public String build(String streamName)`



#### Parameters

-   **_streamName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The identifier for the stream - for example, “q”.


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The SAQL query string represented by the QueryNode.

### foreach(projections)

Applies a set of expressions to every row in a dataset. This action is often referred to as projection.

#### Signature

`public wave.QueryNode foreach(List<wave.ProjectionNode> projections)`



#### Parameters

-   **_projections_**:

    Type: List\<[wave.ProjectionNode](https://developer.salesforce.com/docs/platform/apex-ref/references/projectionnode/apex-class-wave-projectionnode.md#projectionnode-class)\>

    A list of ProjectionNodes to be added to this QueryNode.


#### Return Value

Type: [wave.QueryNode](#querynode-class)

### group(groups)

Groups matched records (group by specific dataset attributes).

#### Signature

`public wave.QueryNode group(List<String> groups)`



#### Parameters

-   **_groups_**:

    Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    A list of expressions.


#### Return Value

Type: [wave.QueryNode](#querynode-class)

#### Example


```apex
Wave.ProjectionNode[] projs = new Wave.ProjectionNode[]{Wave.QueryBuilder.get('Name'), Wave.QueryBuilder.get('Revenue').sum().alias('REVENUE_SUM')};
String query = Wave.QueryBuilder.load('datasetId', 'datasetVersionId').group(new String[]{'Name'}).foreach(projs).build('q');
```

### group()

Groups matched records (group by all).

#### Signature

`public wave.QueryNode group()`



#### Return Value

Type: [wave.QueryNode](#querynode-class)

#### Example


```apex
String query = Wave.QueryBuilder.load('datasetId', 'datasetVersionId').group().foreach(projs).build('q');
```

### order(orders)

Sorts in ascending or descending order on one or more fields.

#### Signature

`public wave.QueryNode order(List<List<String>> orders)`



#### Parameters

-   **_orders_**: Type: List\<List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>\> A list of column names and associated ascending or descending keywords, for example

    
    ```apex
    List<List<String>>{new List<String>{'Name', 'asc'}, new List<String>{'Revenue', 'desc'}}
    ```


#### Return Value

Type: [wave.QueryNode](#querynode-class)

### cap(cap)

Limits the number of results that are returned.

#### Signature

`global Wave.QueryNode cap(Integer cap)`



#### Parameters

-   **_cap_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    The maximum number of rows to return.


#### Return Value

Type: [wave.QueryNode](#querynode-class)

### filter(filterCondition)

Selects rows from a dataset based on a filter condition (a predicate).

#### Signature

`public wave.QueryNode filter(String filterCondition)`



#### Parameters

-   **_filterCondition_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    For example: `filter('Name != \'My Name\'')`


#### Return Value

Type: [wave.QueryNode](#querynode-class)

### filter(filterConditions)

Selects rows from a dataset based on multiple filter conditions (predicates).

#### Signature

`public wave.QueryNode filter(List<String> filterCondition)`



#### Parameters

-   **_filterCondition_**:

    Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    A list of filter conditions.


#### Return Value

Type: [wave.QueryNode](#querynode-class)

### execute(streamName)

Execute the query and return rows as JSON.

#### Signature

`global ConnectApi.LiteralJson execute(String streamName)`



#### Parameters

-   **_streamName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The query stream to execute. For example:

    
    ```apex
    ConnectApi.LiteralJson result = Wave.QueryBuilder.load('datasetId',
          'datasetVersionId').group().foreach(projs).execute('q');
    ```


#### Return Value

Type: ConnectApi.LiteralJson

