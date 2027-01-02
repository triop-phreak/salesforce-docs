---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bcdb509fba679800f432f7331a05f73315c754c7fba682c126b0a5153e24511
title: Relationship Queries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-soql-sosl/guides/soql-sosl/sforce-api-calls-soql-relationships.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9158e9e5447b41179076a42cafc405f52510799f67e761b143c5f281e1cd44ed
products:
  - Salesforce Platform
---

# Relationship Queries

Client applications need to be able to query for more than a single type of object at a time. SOQL provides syntax to support these types of queries, called relationship queries, against standard objects and custom objects. Relationship queries traverse parent-to-child and child-to-parent relationships between objects to filter and return results.

Relationship queries are similar to SQL joins. However, you cannot perform arbitrary SQL joins. The relationship queries in SOQL must traverse a valid relationship path as defined in the rest of this section.

You can use relationship queries to return objects of one type based on criteria that applies to objects of another type, for example, “return all accounts created by Bob Jones and the contacts associated with those accounts.” There must be a parent-to-child or child-to-parent relationship connecting the objects. You can’t write arbitrary queries such as “return all accounts and users created by Bob Jones.”

Use the following topics to understand and use relationship queries in SOQL.

- [Understanding Relationship Names](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-understanding.md#understanding-relationship-names)
- [Using Relationship Queries](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-query-using.md#using-relationship-queries)
- [Understanding Relationship Names, Custom Objects, and Custom Fields](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-and-custom-objects.md#understanding-relationship-names-custom-objects-and-custom-fields)
- [Understanding Query Results](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-query-results.md#understanding-query-results)
- [null Values in Lookup Relationships and Outer Joins](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-lookup.md#null-values-in-lookup-relationships-and-outer-joins)
- [Identifying Parent and Child Relationships](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-parent-child.md#identifying-parent-and-child-relationships)
- [Understanding Relationship Fields and Polymorphic Fields](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-and-polymorph-keys.md#understanding-relationship-fields-and-polymorphic-fields)
- [Understanding Relationship Query Limitations](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-query-limits.md#understanding-relationship-query-limitations)
- [Using Relationship Queries with History Objects](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-query-hist.md#using-relationship-queries-with-history-objects)
- [Using Relationship Queries with Data Category Selection Objects](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-query-datacat.md#using-relationship-queries-with-data-category-selection-objects)
- [Using Relationship Queries with the Partner WSDL](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-query-partner-wsdl.md#using-relationship-queries-with-the-partner-wsdl)
