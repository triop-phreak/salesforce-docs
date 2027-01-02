---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 651b36208fed6c78c42b4bee5f6fa32fd3e7b9e44b55e694607d0107f6b7f4a3
title: QueryBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-wave/querybuilder/apex-class-wave-querybuilder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-wave-querybuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57b62974c056616ad9035a8739ae17cbcd836613ee22ecdd815c116eae952865
products:
  - Salesforce Platform
---

# QueryBuilder Class

The QueryBuilder class provides methods for constructing well-formed SAQL queries to pass to CRM Analytics.

## Namespace

wave

## Usage

Use QueryBuilder and its associated classes, `Wave.ProjectionNode` and `Wave.QueryNode`, to incrementally build your SAQL statement. For example:


```apex
public static void executeApexQuery(String name){
  Wave.ProjectionNode[] projs = new Wave.ProjectionNode[]{
    Wave.QueryBuilder.get('State').alias('State'), 
    Wave.QueryBuilder.get('City').alias('City'), 
    Wave.QueryBuilder.get('Revenue').avg().alias('avg_Revenue'), 
    Wave.QueryBuilder.get('Revenue').sum().alias('sum_Revenue'),                                     
    Wave.QueryBuilder.count().alias('count')};
                
  ConnectApi.LiteralJson result = Wave.QueryBuilder.load('0FbD00000004DSzKAM', '0FcD00000004FEZKA2')
    .group(new String[]{'State', 'City'})
    .foreach(projs)
    .execute('q');
  String response = result.json;
}
```

## Examples

QueryBuilder is the core of this first phase of the CRM Analytics Apex SDK, so let’s take a closer look. Here’s a simple count query.


```apex
Wave.ProjectionNode[] projs = new Wave.ProjectionNode[]{Wave.QueryBuilder.count().alias('c')};
String query = Wave.QueryBuilder.load('datasetId', 'datasetVersionId').group().foreach(projs).build('q');
```

The resulting SAQL query looks like this:


```nolang
q = load "datasetId/datasetVersionId";
q = group q by all;
q = foreach q generate count as c;
```

Here’s a more complex example that uses a union statement.


```apex
Wave.ProjectionNode[] projs = new Wave.ProjectionNode[]{Wave.QueryBuilder.get('Name'), Wave.QueryBuilder.get('AnnualRevenue').alias('Revenue')};
Wave.QueryNode nodeOne = Wave.QueryBuilder.load('datasetOne','datasetVersionOne').foreach(projs);
Wave.QueryNode nodeTwo = Wave.QueryBuilder.load('datasetTwo', 'datasetVersionTwo').foreach(projs);
String query = Wave.QueryBuilder.union(new List<Wave.QueryNode>{nodeOne, nodeTwo}).build('q');
```

The resulting SAQL query has two projection streams, _qa_ and _qb_.


```nolang
qa = load "datasetOne/datasetVersionOne";
qa = foreach q generate Name,AnnualRevenue as Revenue;
qb = load "datasetTwo/datasetVersionTwo";
qb = foreach q generate Name,AnnualRevenue as Revenue;
q = union qa, qb;
```

-   **[QueryBuilder Methods](#querybuilder-methods)**  


## QueryBuilder Methods

The following are methods for `QueryBuilder`.

-   **[load(datasetID, datasetVersionID)](#loaddatasetid-datasetversionid)**  


    Load a stream from a dataset.

-   **[count()](#count)**  


    Calculate the number of rows that match the query criteria.

-   **[get(projection)](#getprojection)**  


    Query by selecting specific attributes.

-   **[union(unionNodes)](#unionunionnodes)**  


    Combine multiple result sets into one result set.

-   **[cogroup(cogroupNodes, groups)](#cogroupcogroupnodes-groups)**  


    Cogrouping means that two input streams are grouped independently and arranged side by side. Only data that exists in both groups appears in the results.


### load(datasetID, datasetVersionID)

Load a stream from a dataset.

#### Signature

`public static wave.QueryNode load(String datasetID, String datasetVersionID)`



#### Parameters

-   **_datasetID_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the dataset.

-   **_datasetVersionID_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID identifying the version of the dataset.


#### Return Value

Type: [wave.QueryNode](https://developer.salesforce.com/docs/platform/apex-ref/references/querynode/apex-class-wave-querynode.md#querynode-class)

### count()

Calculate the number of rows that match the query criteria.

#### Signature

`public static wave.ProjectionNode count()`



#### Return Value

Type: [wave.ProjectionNode](https://developer.salesforce.com/docs/platform/apex-ref/references/projectionnode/apex-class-wave-projectionnode.md#projectionnode-class)

### get(projection)

Query by selecting specific attributes.

#### Signature

`public static wave.ProjectionNode get(String proj)`



#### Parameters

-   **_proj_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The name of the column to query.


#### Return Value

Type: [wave.ProjectionNode](https://developer.salesforce.com/docs/platform/apex-ref/references/projectionnode/apex-class-wave-projectionnode.md#projectionnode-class)

### union(unionNodes)

Combine multiple result sets into one result set.

#### Signature

`global static Wave.QueryNode union(List<Wave.QueryNode> unionNodes)`



#### Parameters

-   **_unionNodes_**:

    Type: List\<[wave.QueryNode](https://developer.salesforce.com/docs/platform/apex-ref/references/querynode/apex-class-wave-querynode.md#querynode-class)\>

    List of nodes to combine.


#### Return Value

Type: [wave.QueryNode](https://developer.salesforce.com/docs/platform/apex-ref/references/querynode/apex-class-wave-querynode.md#querynode-class)

### cogroup(cogroupNodes, groups)

Cogrouping means that two input streams are grouped independently and arranged side by side. Only data that exists in both groups appears in the results.

#### Signature

`global static Wave.QueryNode cogroup(List<Wave.QueryNode> cogroupNodes, List<List<String>> groups)`



#### Parameters

-   **_cogroupNodes_**:

    Type: [wave.QueryNode](https://developer.salesforce.com/docs/platform/apex-ref/references/querynode/apex-class-wave-querynode.md#querynode-class)

    List of nodes to group.

-   **_groups_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The type of grouping.


#### Return Value

Type: [wave.QueryNode](https://developer.salesforce.com/docs/platform/apex-ref/references/querynode/apex-class-wave-querynode.md#querynode-class)

