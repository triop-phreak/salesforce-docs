---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a887849df003410146d755cd456ad460b130fc19f7d9521eb880d3798fe96185
title: Introduction to Tableau Metadata API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/index.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/index.html
source_site: help.tableau.com
content_type: documentation
content_hash: 733ab176f2604e52dd5df8056223734adc6d2267fe2c458aee7e1113133ea038
description: Documentation for the Tableau Metadata API
---
# Introduction to Tableau Metadata API

  

The Tableau Metadata API discovers and indexes all of the content on your Tableau Cloud site or Tableau Server, including workbooks, data sources, flows, and metrics. Indexing is used to gather information about Tableau content, or metadata, about the schema and lineage of the content. Then from the metadata, Metadata API identifies all of the databases, files, and tables used by the content on your Tableau Cloud site or Tableau Server.

You can do the following tasks using the Metadata API:

- **Discover data** that’s associated with the content published to your Tableau Cloud site or your Tableau Server. Search for external assets like tables, databases, and data sources.
- **Track lineage** or the relationships between content and external assets, like data sources and workbooks. For example, identify which workbooks use a specific published data source.
- **Perform impact analysis**. Using upstream and downstream lineage information, you can evaluate impact of changes to content. For example, find all worksheets that depend on a database table column or identify the authors you should notify when a data source change occurs.

**In this section**

## What is Tableau metadata?

The Metadata API discovers, tracks, stores, and then surfaces information about Tableau content.

The content can be categorized by type (e.g., table or workbook). The content can be unique to Tableau (e.g., embedded data sources and calculated fields) and its external assets not unique to Tableau (e.g., database tables and columns). Both content and external assets can have information attached to them (e.g., tags and ratings). Both content and external assets can also have relationships to other content and external assets.

The relationships among the content and external assets and the information about each is the metadata.

## Metadata API and GraphQL

The Metadata API uses GraphQL, a query language for APIs that describes how to ask for and return only the data that you’re interested in.

For general information about GraphQL and what you can do with it, see [GraphQL.org \[↗\]](https://graphql.org).

## When to use the Metadata API?

The Metadata API is fast and flexible. Use the Metadata API when you are looking to find out specific information about the relationships between content and assets or their structures.

## When to use the Tableau REST API?

With regard to metadata, you can use the Tableau REST API to make similar queries as with the Metadata API. However, if your Tableau Cloud site or Tableau Server is licensed with Data Management, you can use the REST API to perform various write operations, such as add, update, or remove external assets; and add additional metadata to the external assets like descriptions, certifications, and data quality warnings. For more information, see [Metadata Methods \[↗\]](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_metadata.htm) topic in the Tableau REST API.

**Note:** You can always use the Tableau REST API for additional tasks like publishing workbooks or data sources, or for administrative tasks, such as creating groups and adding or removing users.

## Differences between using GraphQL and REST

If you’re familiar with REST APIs then you understand the concepts of endpoints (or resources) and HTTP requests. For example, if you are using the Tableau REST API and you want to find all the workbooks on your Tableau Cloud site or Tableau Server, you can make a GET request to return that information. If you want to find out something else, you need to make another request to a different endpoint.

Like REST APIs, GraphQL is also served over HTTP. However, instead of sending requests to multiple endpoints to return the data of interest, you can make one query to one endpoint and have that filtered to return only what you ask for. A GraphQL server is associated with one endpoint.

GraphQL is based on the concept of a graph (queries) and the relationship between the types (objects) defined by the GraphQL schema.