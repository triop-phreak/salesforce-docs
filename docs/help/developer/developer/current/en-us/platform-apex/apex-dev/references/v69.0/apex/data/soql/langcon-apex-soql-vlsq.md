---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60e077cf0734277749fee198cb94524a470ed4fb6914377f2835d1e830f05501
title: Working with Very Large SOQL Queries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/data/soql/langcon-apex-soql-vlsq.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-soql-vlsq.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c78580b5907946d9a4245e7dab54437434ffdf4cc27371ab805dfa097e089673
products:
  - Salesforce Platform
---

# Working with Very Large SOQL Queries

Your SOQL query sometimes returns so many sObjects that the limit on heap size is exceeded and an error occurs. To resolve, use a SOQL query for loop instead, since it can process multiple batches of records by using internal calls to query and queryMore.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

For example, if the results are too large, this syntax causes a runtime exception:



```apex
Account[] accts = [SELECT Id FROM Account WITH USER_MODE];

```

Instead, use a SOQL query `for` loop as in one of the following examples:



```apex
// Use this format if you are not executing DML statements
// within the for loop
for (Account a : [SELECT Id, Name FROM Account
                  WHERE Name LIKE 'Acme%' WITH USER_MODE]) {
    // Your code without DML statements here
}

// Use this format for efficiency if you are executing DML statements
// within the for loop
for (List<Account> accts : [SELECT Id, Name FROM Account
                            WHERE Name LIKE 'Acme%' WITH USER_MODE]) {
    for (Account a : accts) {
    // Your code here
    }
    update as user accts;
}
```

**note:** Using the SOQL query within the `for` loop reduces the possibility of reaching the limit on heap size. However, this approach can result in more CPU cycles being used with increased DML calls. For more information, see [SOQL For Loops Versus Standard SOQL Queries](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_loops_for_SOQL.htm#soql_for_loop_desc).

The following example demonstrates a SOQL query `for` loop that’s used to mass update records. Suppose that you want to change the last name of a contact in records for contacts whose first and last names match specified criteria:



```apex
public void massUpdate() {
    for (List<Contact> contacts:
      [SELECT FirstName, LastName FROM Contact WITH USER_MODE]) {
        for(Contact c : contacts) {
            if (c.FirstName == 'Barbara' &&
              c.LastName == 'Gordon') {
                c.LastName = 'Wayne';
            }
        }
        update as user contacts;
    }
}
```

Instead of using a SOQL query in a `for` loop, the preferred method of mass updating records is to use [batch Apex](https://developer.salesforce.com/docs/platform/apex-dev/bulk/apex-batch.md), which minimizes the risk of hitting governor limits.

For more information, see [SOQL For Loops](https://developer.salesforce.com/docs/platform/apex-dev/langcon/loops/langcon-apex-loops-for-soql.md).

## More Efficient SOQL Queries

For best performance, SOQL queries must be selective, particularly for queries inside triggers.

## Selective SOQL Query Criteria

- A query is selective when one of the query filters is on an indexed field and the query filter reduces the resulting number of rows below a system-defined threshold. The performance of the SOQL query improves when two or more filters used in the WHERE clause meet the mentioned conditions.
- As a best practice, a query is considered selective when a query filter on an indexed field matches less than 10% of the total rows.

## Custom Index Considerations for Selective SOQL Queries

- The following fields are indexed by default.

  - Primary keys (Id, Name, and OwnerId fields)
  - Foreign keys (lookup or master-detail relationship fields)
  - Audit dates (CreatedDate and SystemModstamp fields)
  - RecordType fields (indexed for all standard objects that feature them)
  - Custom fields that are marked as External ID or Unique

- Fields not indexed by default are automatically indexed when the Salesforce optimizer recognizes that an index can improve performance for frequently run queries.
- Salesforce Support can add custom indexes on request for customers.
- A custom index can’t be created on these types of fields: multi-select picklists, currency fields in a multicurrency organization, long text fields, some formula fields, and binary fields (fields of type blob, file, or encrypted text.) New data types, typically complex ones, are periodically added to Salesforce, and fields of these types don’t always allow custom indexing.
- You can’t create custom indexes on formula fields that include invocations of the `TEXT` function on picklist fields.
- Typically, a custom index isn’t used in these cases.


    -   The queried values exceed the system-defined threshold.
    -   The filter operator is a negative operator such as `NOT EQUAL TO` (or `!=`), `NOT CONTAINS`, and `NOT STARTS WITH`.
    -   The `CONTAINS` operator is used in the filter, and the number of rows to be scanned exceeds 333,333. The `CONTAINS` operator requires a full scan of the index. This threshold is subject to change.
    -   You’re comparing with an empty value (`Name != ‘’`).
    However, there are other complex scenarios in which custom indexes can’t be used. Contact your Salesforce representative if your scenario isn’t covered by these cases or if you need further assistance with non-selective queries.

## Examples of Selective SOQL Queries

To better understand whether a query on a large object is selective or not, let’s analyze some queries. For these queries, assume that there are more than 1 million records for the Account sObject. These records include soft-deleted records, that is, deleted records that are still in the Recycle Bin.

Query 1:



```apex
SELECT Id FROM Account WHERE Id IN (<list of account IDs>)
```

The `WHERE` clause is on an indexed field (Id). If `SELECT COUNT() FROM Account WHERE Id IN (<list of account IDs>)` returns fewer records than the selectivity threshold, the index on `Id` is used. This index is typically used when the list of IDs contains only a few records.

Query 2:



```apex
SELECT Id FROM Account WHERE Name != ''
```

Since Account is a large object even though Name is indexed (primary key), this filter returns most of the records, making the query non-selective.

Query 3:



```apex
SELECT Id FROM Account WHERE Name != '' AND CustomField__c = 'ValueA'
```

Here we have to see if any filter, when considered individually, is selective. As we saw in the previous example, the first filter isn’t selective. So let’s focus on the second one. If the count of records returned by `SELECT COUNT() FROM Account WHERE CustomField__c = 'ValueA'` is lower than the selectivity threshold, and CustomField\_\_c is indexed, the query is selective.
