---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d60e8ecf4550d4beb5eeb4e500a857e3466f6cf6ea14bf3d0a3e5ffba83956a0
title: SOQL and SOSL Queries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/data/soql/langcon-apex-soql.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-soql.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d80789fd0fff1587365ae22246a25b50a38c6a7de2e1a4cada5b1b5d7cb72a16
products:
  - Salesforce Platform
---

# SOQL and SOSL Queries

You can evaluate Salesforce Object Query Language (SOQL) or Salesforce Object Search Language (SOSL) statements on-the-fly in Apex by surrounding the statement in square brackets.

## SOQL Statements

SOQL statements evaluate to a list of sObjects, a single sObject, or an Integer for `count` method queries.

For example, you could retrieve a list of accounts that are named Acme:



```apex
List<Account> aa = [SELECT Id, Name FROM Account WHERE Name = 'Acme' WITH USER_MODE];
```

From this list, you can access individual elements:



```apex
if (!aa.isEmpty()) {
   // Execute commands
}
```

You can also create new objects from SOQL queries on existing ones. This example creates a new contact for the first account with the number of employees greater than 10.



```apex
Contact c = new Contact(Account = [SELECT Name FROM Account
    WHERE NumberOfEmployees > 10 WITH USER_MODE LIMIT 1]);
c.FirstName = 'James';
c.LastName = 'Yoyce';

```

The newly created object contains null values for its fields, which must be set.

The `count` method can be used to return the number of rows returned by a query. The following example returns the total number of contacts with the last name of Weissman:



```apex
Integer i = [SELECT COUNT() FROM Contact WHERE LastName = 'Weissman' WITH USER_MODE];
```

You can also operate on the results using standard arithmetic:



```apex
Integer j = 5 * [SELECT COUNT() FROM Account WITH USER_MODE];
```

SOQL limits apply when executing SOQL queries. See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/limits/apex-gov-limits.md).

For a full description of SOQL query syntax, see the [Salesforce SOQL and SOSL Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/).

## SOSL Statements

SOSL statements evaluate to a list of lists of sObjects, where each list contains the search results for a particular sObject type. The result lists are always returned in the same order as they were specified in the SOSL query. If a SOSL query doesn’t return any records for a specified sObject type, the search results include an empty list for that sObject.

For example, you can return a list of accounts, contacts, opportunities, and leads that begin with the phrase map:



```apex
List<List<SObject>> searchList = [FIND 'map*' IN ALL FIELDS RETURNING Account (Id, Name), Contact, Opportunity, Lead WITH USER_MODE];
```

The syntax of the `FIND` clause in Apex differs from the syntax of the `FIND` clause in SOAP API and REST API:

- In Apex, the value of the `FIND` clause is demarcated with single quotes. For example:

  

  ```apex
  FIND 'map*' IN ALL FIELDS RETURNING Account (Id, Name), Contact, Opportunity, Lead
  ```

  Apex that is running in system mode ignores field-level security while scanning for a match using `IN ALL FIELDS`.

- In the API, the value of the `FIND` clause is demarcated with braces. For example:

  

  ```apex
  FIND {map*} IN ALL FIELDS RETURNING Account (Id, Name), Contact, Opportunity, Lead
  ```

From `searchList`, you can create arrays for each object returned:



```apex
Account [] accounts = ((List<Account>)searchList[0]);
Contact [] contacts = ((List<Contact>)searchList[1]);
Opportunity [] opportunities = ((List<Opportunity>)searchList[2]);
Lead [] leads = ((List<Lead>)searchList[3]);
```

SOSL limits apply when executing SOSL queries. See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/limits/apex-gov-limits.md).

**note:** The 4,000 characters limit for `WHERE` clause strings doesn’t apply to SOQL queries in Apex if the `WHERE` clause includes the `IN` operator.

For a full description of SOSL query syntax, see the [Salesforce SOQL and SOSL Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/).

- [Working with SOQL and SOSL Query Results](https://developer.salesforce.com/docs/platform/apex-dev/references/soql/langcon-apex-soql-working-with-results.md)

- [Accessing sObject Fields Through Relationships](https://developer.salesforce.com/docs/platform/apex-dev/langcon/datatypes/langcon-apex-sobjects-field-relationships.md)

- [Understanding Foreign Key and Parent-Child Relationship SOQL Queries](https://developer.salesforce.com/docs/platform/apex-dev/references/soql/langcon-apex-soql-foreign-key.md)

- [Working with SOQL Aggregate Functions](https://developer.salesforce.com/docs/platform/apex-dev/references/soql/langcon-apex-soql-agg-fns.md)


    Aggregate functions in SOQL, such as `SUM()` and `MAX()`, allow you to roll up and summarize your data in a query.

- [Working with Very Large SOQL Queries](https://developer.salesforce.com/docs/platform/apex-dev/references/soql/langcon-apex-soql-vlsq.md)


    Your SOQL query sometimes returns so many sObjects that the limit on heap size is exceeded and an error occurs. To resolve, use a SOQL query for loop instead, since it can process multiple batches of records by using internal calls to query and queryMore.

- [Using SOQL Queries That Return One Record](https://developer.salesforce.com/docs/platform/apex-dev/references/soql/langcon-apex-soql-single-row.md)


    SOQL queries can be used to assign a single sObject value when the result list contains only one element.

- [Improve Performance by Avoiding Null Values](https://developer.salesforce.com/docs/platform/apex-dev/references/soql/langcon-apex-soql-filtering-nulls.md)

- [Working with Polymorphic Relationships in SOQL Queries](https://developer.salesforce.com/docs/platform/apex-dev/references/soql/langcon-apex-soql-polymorphic-relationships.md)


    A polymorphic relationship is a relationship between objects where a referenced object can be one of several different types. For example, the `Who` relationship field of a Task can be a Contact or a Lead.

- [Using Apex Variables in SOQL and SOSL Queries](https://developer.salesforce.com/docs/platform/apex-dev/references/soql/langcon-apex-soql-variables.md)

- [Querying All Records with a SOQL Statement](https://developer.salesforce.com/docs/platform/apex-dev/references/soql/langcon-apex-soql-query-all-rows.md)
