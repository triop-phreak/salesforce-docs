---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e180466915544dd1574ea8cb6a760b97f783b086a22ea4fa5fdb16f96acb96e2
title: Unsupported PushTopic Queries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/pushtopics/unsupported-soql-statements.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/unsupported-soql-statements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee8a6fcfb2dc7305105a2b30e47885de80574f33a84f3c2b3fa5abe9aacc6c10
products:
  - Salesforce Platform
---

# Unsupported PushTopic Queries

These SOQL statements aren’t supported in PushTopic queries.

-   Queries without an `Id` in the selected fields list
-   Semi-joins and anti-joins

    -   Example query: `SELECT Id, Name FROM Account WHERE Id IN (SELECT AccountId FROM Contact WHERE Title = 'CEO')`
    -   Error message: `INVALID_FIELD, semi/anti join sub-selects are not supported`
-   Aggregate queries (queries that use AVG, MAX, MIN, and SUM)

    -   Example query: `SELECT Id, AVG(AnnualRevenue) FROM Account`
    -   Error message: `INVALID_FIELD, Aggregate queries are not supported`
-   `COUNT`

    -   Example query: `SELECT Id, Industry, Count(Name) FROM Account`
    -   Error message: `INVALID_FIELD, Aggregate queries are not supported`
-   `LIMIT`

    -   Example query: `SELECT Id, Name FROM Contact LIMIT 10`
    -   Error message: `INVALID_FIELD, 'LIMIT' is not allowed`
-   Relationships aren’t supported, but you can reference an ID:

    -   Example query: `SELECT Id, Contact.Account.Name FROM Contact`
    -   Error message: `INVALID_FIELD, relationships are not supported`
-   Searching for values in Text Area fields.
-   `ORDER BY`

    -   Example query: `SELECT Id, Name FROM Account ORDER BY Name`
    -   Error message: `INVALID_FIELD, 'ORDER BY' clause is not allowed`
-   `GROUP BY`

    -   Example query: `SELECT Id, AccountId FROM Contact GROUP BY AccountId`
    -   Error message: `INVALID_FIELD, 'Aggregate queries are not supported'`
-   Formula fields in WHERE clauses (But formula fields are supported in SELECT clauses.)
-   `NOT`


    -   Example query: `SELECT Id FROM Account WHERE NOT Name = 'Salesforce.com'`
    -   Error message: `INVALID_FIELD, 'NOT' is not supported`
    To make this a valid query, change it to `SELECT Id FROM Account WHERE Name != 'Salesforce.com'`.

    **note:** The `NOT IN` phrase is supported in PushTopic queries.

-   `OFFSET`

    -   Example query: `SELECT Id, Name FROM Account WHERE City = 'New York' OFFSET 10`
    -   Error message: `INVALID_FIELD, 'OFFSET' clause is not allowed`
-   `TYPEOF`

    -   Example query: `SELECT TYPEOF Owner WHEN User THEN LastName ELSE Name END FROM Case`
    -   Error message: `INVALID_FIELD, 'TYPEOF' clause is not allowed`
-   Roll-up summary fields. If a PushTopic query contains a roll-up summary field for an object, notifications aren’t be sent for changes (create, update, delete, and undelete) in that field.

