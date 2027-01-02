---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4234d818fcca37b901f331178762d79f8c78fe92d614a06a0a0ca78c851f4a6e
title: Using Composite Graphs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-composite-graph-introduction.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-composite-graph-introduction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a175ae1367f75470ecb9c8c206c0557055305a09d77d02a0f8013b3e835d89c
products:
  - Salesforce Platform
---

# Using Composite Graphs

Composite graphs provide an enhanced way to perform composite requests, which execute a series of REST API requests in a single call.

- Regular [composite requests](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-composite-composite.md) allow you to execute a series of REST API requests in a single call. And you can use the output of one request as the input to a subsequent request.

- Composite graphs extend regular composite requests by allowing you to assemble a more complicated and complete series of related objects and records.

- Composite graphs also enable you to ensure that the steps in a given set of requests are either all completed or all not completed. If you use this option, you don’t have to check which requests were successful.

- Regular composite requests have a limit of 25 subrequests. Composite graphs increase this limit to 500.

## Defining Composite Graphs

In general, a graph is a collection of connected nodes.

![an example of connected nodes](https://developer.salesforce.com/media/api-rest/composite_graph_connected_nodes.png '{"class": "image-lg"}')

In the context of composite graph operations, the nodes are composite subrequests. For example, a node can be a composite subrequest like this:

```nolang
{
    "url" : "/services/data/v68.0/sobjects/Account/",
    "body" : {
        "name" : "Cloudy Consulting"
    },
    "method" : "POST",
    "referenceId" : "reference_id_account_1"
}

```

Each node features an endpoint representing a record.


Composite graph requests support only these URLs.

| URL                                                                | Supported HTTP Methods                                                                    |     |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | --- |
| `/services/data/vXX.X/sobjects/sObject`                            | POST. See [sObject Basic Information](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-basic-info.md).                   |     |
| `/services/data/vXX.X/sobjects/sObject/id`                         | DELETE, GET, PATCH. See [sObject Rows](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-retrieve.md).                    |     |
| `/services/data/vXX.X/sobjects/sObject/customFieldName/externalId` | DELETE, GET, PATCH, POST. See [sObject Rows by External ID](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-upsert.md). |     |

A composite graph can be _directed_ meaning that some nodes use information from other nodes. For example, a node that creates a Contact can use the ID of an Account node to link the Contact with the Account.

![an example of directed nodes](https://developer.salesforce.com/media/api-rest/composite_graph_directed_nodes.png)

For example:

```nolang
{
   "graphs": [{
      "graphId": "graph1",
      "compositeRequest": [{
            "body": {
               "name": "Cloudy Consulting"
            },
            "method": "POST",
            "referenceId": "reference_id_account_1",
            "url": "/services/data/v68.0/sobjects/Account/"
         },
         {
            "body": {
               "FirstName": "Nellie",
               "LastName": "Cashman",
               "AccountId": "@{reference_id_account_1.id}"
            },
            "method": "POST",
            "referenceId": "reference_id_contact_1",
            "url": "/services/data/v68.0/sobjects/Contact/"
         }
      ]
   }]
}
```

## Defining Composite Graphs in JSON

A composite graph is defined in JSON like this:

```nolang
{
    "graphId" : "graphId",
    graph
}
```

In other words, like this, where each `compositeSubrequest` is a [composite subrequest](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-composite-graph-composite-subrequest.md):

```nolang
{
    "graphId" : "graphId",
    "compositeRequest" : [
        compositeSubrequest,
        compositeSubrequest,
        ...
    ]
}
```

The `graphId` parameters enable you to identify the graphs when viewing the response. They need not be numeric, but they must follow these restrictions:

- They must be unique within each composite graph operation.
- They must begin with an alphanumeric character.
- They must be less that 40 characters long.
- They can’t contain a period (’.’).

A single composite graph request can use one or more composite graphs. See [Using a Composite Graph](https://developer.salesforce.com/docs/platform/api-rest/do-me/using-resources-composite-graph.md).

## Example: Create Accounts, Contacts, Campaigns, Opportunities, Leads, and CampaignMembers with a Composite Graph Request

This example shows a composite graph that performs the following actions:

1.  Create Account 1.
2.  Create Account 2 as a child of Account 1.
3.  Create:

    1.  Contact 1, linked to Account 2.
    2.  Contact 2, who reports to Contact 1.
    3.  Contact 3 who reports to Contact 2.

4.  Create a Campaign.
5.  Create an Opportunity linked to Account 2 and the Campaign.
6.  Create a Lead.
7.  Create a CampaignMember linked to the Lead and the Campaign.

![example of a nested graph](https://developer.salesforce.com/media/api-rest/composite_graph_nested_sample.png)

The JSON for this graph is:

```nolang
{
   "graphId" : "1",
   "compositeRequest" : [
      {
         "url" : "/services/data/v68.0/sobjects/Account/",
         "body" : {
           "name" : "Cloudy Consulting",
           "description" : "Parent account"
         },
         "method" : "POST",
         "referenceId" : "reference_id_account_1"
      },
      {
         "url" : "/services/data/v68.0/sobjects/Account/",
         "body" : {
           "name" : "Easy Spaces",
           "description" : "Child account",
          ."ParentId" : "@{reference_id_account_1.id}"
         },
         "method" : "POST",
         "referenceId" : "reference_id_account_2"
      },
      {
         "url" : "/services/data/v68.0/sobjects/Contact/",
         "body" : {
           "FirstName" : "Sam",
           "LastName" : "Steele",
           "AccountId" : "@{reference_id_account_2.id}"
         },
         "method" : "POST",
         "referenceId" : "reference_id_contact_1"
      },
      {
         "url" : "/services/data/v68.0/sobjects/Contact/",
         "body" : {
           "FirstName" : "Charlie",
           "LastName" : "Dawson",
           "ReportsToId" : "@{reference_id_contact_1.id}"
         },
         "method" : "POST",
         "referenceId" : "reference_id_contact_2"
      },
      {
         "url" : "/services/data/v68.0/sobjects/Contact/",
         "body" : {
           "FirstName" : "Nellie",
           "LastName" : "Cashman",
           "ReportsToId" : "@{reference_id_contact_2.id}"
         },
         "method" : "POST",
         "referenceId" : "reference_id_contact_3"
      },
      {
         "url" : "/services/data/v68.0/sobjects/Campaign/",
         "body" : {
           "name" : "Spring Campaign"
         },
         "method" : "POST",
         "referenceId" : "reference_id_campaign"
      },
      {
         "url" : "/services/data/v68.0/sobjects/Opportunity/",
         "body" : {
           "name" : "Opportunity",
           "stageName" : "Value Proposition",
           "closeDate" : "2025-12-31",
           "CampaignId" : "@{reference_id_campaign.id}",
           "AccountId" : "@{reference_id_account_2.id}"
         },
         "method" : "POST",
         "referenceId" : "reference_id_opportunity"
      },
      {
         "url" : "/services/data/v68.0/sobjects/Lead/",
         "body" : {
           "FirstName" : "Belinda",
           "LastName" : "Mulroney",
           "Company" : "Klondike Quarry",
           "Email" : "bmulroney@example.com"
         },
         "method" : "POST",
         "referenceId" : "reference_id_lead"
      },
      {
         "url" : "/services/data/v68.0/sobjects/CampaignMember/",
         "body" : {
           "CampaignId" : "@{reference_id_campaign.id}",
           "LeadId" : "@{reference_id_lead.id}"
         },
         "method" : "POST",
         "referenceId" : "reference_id_campaignmember"
      }
    ]
}
```

## Example: GET Details About a Resource and Then Use Them in a Composite Graph Request

This example shows how you can use GET on a resource, and then use properties of that resource in subsequent requests.

```nolang
{
   "graphs" : [
      {
         "graphId" : "graph1",
         "compositeRequest" : [
            {
               "method" : "GET",
               "url" : "/services/data/v68.0/sobjects/Account/001R0000003fSRrIAM",
               "referenceId" : "refAccount"
            },
            {
               "body" : {
                  "name" : "Amazing opportunity for @{refAccount.Name}",
                  "StageName" : "Stage 1",
                  "CloseDate" : "2025-06-01T23:28:56.782Z",
                  "AccountId" : "@{refAccount.Id}"
               },
               "method" : "POST",
               "url" : "/services/data/v68.0/sobjects/Opportunity",
               "referenceId" : "newOpportunity"
            }
         ]
      }
   ]
}
```

## Graph Depth

- Nodes with no parents are considered to be at depth 1.

- The depth of another node is the maximum number of edges in the graph from depth 1 to that node. An edge between two nodes occurs when the one node uses a property (such as `@{reference_account.id}` ) from another node.

![a sample composite graph showing nodes nested at different depths](https://developer.salesforce.com/media/api-rest/composite_graph_nested_depths.png)

## The AllOrNone Parameter

In standard [composite operations](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-composite-composite.md), the only control over what happens if an error occurs is the `allOrNone` parameter. If the value is `true`, the entire composite request is rolled back. If the value is `false`, the remaining subrequests that don’t depend on the failed subrequest are executed. Dependent subrequests aren’t executed, which can lead to a mix of processed and unprocessed records.

Composite graphs have the advantage that each graph is guaranteed to either complete all its subrequests successfully or to be rolled back completely. In other words, the `allOrNone` parameter is implicitly considered to be `true` for each graph. A composite graph request never results in a mix of processed and unprocessed records.

To ensure that graphs are independent, the following rules apply.

1.  Subrequests in one graph can’t reference subrequests from another graph.
2.  Each graph in one composite graph operation must be independent. If one graph can’t be processed successfully, that must not prevent other graphs in the same operation from being processed.

## Best Practices

As a general practice, keep your graphs as small as possible. For example, it’s more efficient to have 50 graphs with 10 nodes rather than 1 graph with 500 nodes. Keeping graphs small has two advantages:

- If one item in a graph fails, only the items in that graph are rolled back. It’s easier to identify and handle errors in smaller graphs.
- The server can process multiple, smaller graphs faster and more efficiently.

## Example: Submitting a Composite Graph Job

For an example showing how to submit a composite graph job, see [Using a Composite Graph](https://developer.salesforce.com/docs/platform/api-rest/do-me/using-resources-composite-graph.md).

