---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a51d616816dfc9f151c4c7841d3ab622b3986ee7e6e00b37f2f5f4e128836610
title: GraphRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-revsalestrxn/graphrequest/apex-class-revsalestrxn-graphrequest.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-revsalestrxn-graphrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0927ae2e7c193d03f5ac8207b6af51176c0118b9bc3ce88540c21a5e7fe863e1
products:
  - Revenue Cloud
---

# GraphRequest Class

Contains constructors and properties to set the graph ID and a list of records to be ingested. The list of records is specified in a key-value map format that contains field values.

## Namespace

[RevSalesTrxn](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-revsalestrxn.md)

-   **[GraphRequest Constructors](#graphrequest-constructors)**  


    Learn more about the available constructors with the GraphRequest class.

-   **[GraphRequest Properties](#graphrequest-properties)**  


    Learn more about the available properties with the GraphRequest class.


## GraphRequest Constructors

Learn more about the available constructors with the GraphRequest class.

The `GraphRequest` class includes these constructors.

-   **[GraphRequest(graphId, records)](#graphrequestgraphid-records)**  


    Creates an instance of the GraphRequest class to assign the graph ID and a list of records to be ingested.


### `GraphRequest(graphId, records)`

Creates an instance of the GraphRequest class to assign the graph ID and a list of records to be ingested.

#### Signature

`public GraphRequest(String graphId, List<RevSalesTrxn.RecordWithReferenceRequest> records)`



#### Parameters

**_graphId_**

Type: String

ID of the graph.

**_records_**

Type: List\<[revsalestrxn.RecordWithReferenceRequest](https://developer.salesforce.com/docs/revenue/revenue-management/recordwithreferencerequest/apex-class-revsalestrxn-recordwithreferencerequest.md#recordwithreferencerequest-class)>

List of records to be ingested.

## GraphRequest Properties

Learn more about the available properties with the GraphRequest class.

The `GraphRequest` class includes these properties.

-   **[graphId](#graphid)**  


    Set the `graphId` property to assign the ID value of the graph.


### `graphId`

Set the `graphId` property to assign the ID value of the graph.

#### Signature

`public String graphId {get; set;}`



#### Property Value

Type: String

