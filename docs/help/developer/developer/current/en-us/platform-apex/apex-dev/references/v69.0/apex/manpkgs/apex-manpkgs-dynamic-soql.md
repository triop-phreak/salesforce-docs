---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2037ae583c555b768bc2eb038602d4514fb4bf113bb73a1526aa34f5383246d
title: Prevent Object and Field Name Collisions in Managed SOQL Queries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/manpkgs/apex-manpkgs-dynamic-soql.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-dynamic-soql.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 722c91df076873e5bde4b124f6d847f030f699a0b037bdcb62e8793b5d8c066d
products:
  - Salesforce Platform
---

# Prevent Object and Field Name Collisions in Managed SOQL Queries

As an independent software vendor (ISV) or managed package developer, prevent namespace shadowing conflicts in dynamic SOQL when a packaged custom object or field shares the same API name as a subscriber's custom field or object. Build a `Database.QueryOptions` object with `explicitNamespace` set to `true`, and pass it as a bind variable in the SOQL `SET OPTIONS` clause.

## Understand Namespace Shadowing in Managed Packages

In managed Apex, if an unqualified custom object, field, or relationship name exists in both the package and the local org, the SOQL parser gives precedence to the package's [default namespace](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-namespace-prefix.md). This default assumption keeps packaged SOQL readable, but it can cause duplicate name errors and other unexpected behavior if a subscriber creates a local custom object or field that shares an API name with the packaged counterpart.

For example, suppose that your managed package uses the namespace `ExPackageNS` and includes an `Age__c` field on Account. A subscriber org also creates an unmanaged `Age__c` field on Account. In packaged Apex at API version 34.0 and later, this dynamic query fails with a duplicate field name error because both field references resolve to the packaged field.



```apex
// Fails in a subscriber org that also has Age__c
List<Account> results = Database.query(
    'SELECT Id, Age__c, ExPackageNS__Age__c FROM Account'
);
```

Similarly, suppose your managed package includes a custom object named `Issue__c`. A subscriber creates their own `Issue__c` custom object. If you run a dynamic SOQL query against `Issue__c` from the managed package, it resolves to the packaged `Issue__c` object due to default namespace shadowing behavior. This behavior can result in either a “field not found” error for subscriber-only fields or the query silently targeting the wrong object.

```apex
// Fails because the LocalOnly__c field exists only on the subcriber's local Issue__c object
List<Issue__c> results = Database.query(
    'SELECT Id, LocalOnly__c FROM Issue__c'
);
```

## How Explicit Namespace Resolution Works

The `explicitNamespace` property for `Database.QueryOptions` prevents namespace shadowing conflicts.

If you set `explicitNamespace` to `true`, this namespace resolution behavior applies.

- An unqualified custom object, field, or relationship name, such as `Age__c`, resolves to the subscriber org.
- A namespace-qualified custom object, field, or relationship name, such as `ExPackageNS__Age__c`, resolves to the managed package.
- If a local match doesn't exist in the subscriber org, the query doesn't fall back to the managed package. To query against the managed package object, field, or relationship name, you must use the namespace-qualified name.

Namespace resolution applies across `SELECT`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, foreign key traversal, aggregates, `DISTANCE` expressions, aliased expressions, relationship names, and subqueries or semi-joins that inherit options from the outer query.

If you set `explicitNamespace` to `false`, the query always resolves to the managed package namespace.

The `explicitNamespace` option is supported only in dynamic SOQL queries. See [Considerations](#considerations) and [Error Handling](#error-handling). You can also pass `Database.QueryOptions` through related dynamic SOQL methods that support binds, including `Database.countQuery` and `Database.countQueryWithBinds`. `Database.getQueryLocator` and `Database.getQueryLocatorWithBinds` queries are supported only outside of Batch Apex contexts.

## Query Package and Subscriber Objects with Dynamic SOQL

Use dynamic SOQL with `explicitNamespace` set to `true` when a subscriber's custom object has the same API name as a custom object in your managed package. The `explicitNamespace` option applies anywhere an sObject type is named in the dynamic SOQL query, including the main `FROM` clause, semi-join and anti-join subqueries (`WHERE Id IN (SELECT ... FROM ...)`), and `TYPEOF ... WHEN` clauses.

In these examples, the managed package `ExPackageNS` contains an `Issue__c` object, and the subscriber has created their own `Issue__c` object.

This example SOQL query uses `Database.query` and resolves to the packaged object.

```apex
// Dynamic SOQL query that resolves to the packaged custom object
Database.QueryOptions opts = Database.QueryOptions.builder()
    .withExplicitNamespace(true)
    .build();

List<ExPackageNS__Issue__c> packagedIssues = Database.query(
    'SELECT Id, Name, ExPackageNS__Severity__c FROM ExPackageNS__Issue__c SET OPTIONS :opts',
    AccessLevel.USER_MODE);
```

This example uses `Database.queryWithBinds` and resolves to the subscriber’s object. Use `List<SObject>`, not `List<Issue__c>`, so that the subscriber's `Issue__c` records are returned.

```apex
// Dynamic SOQL query that resolves to the subscriber custom object
Database.QueryOptions opts = Database.QueryOptions.builder()
    .withExplicitNamespace(true)
    .build();

List<SObject> subscriberIssues = Database.queryWithBinds(
    'SELECT Id, Name, LocalOnly__c FROM Issue__c WHERE Priority__c = :priority SET OPTIONS :opts',
    new Map<String, Object>{ 'opts' => opts, 'priority' => 'High' },
    AccessLevel.USER_MODE);

```

This example uses the `IN` and `NOT IN` clauses to query for accounts that have a subscriber issue, but not a packaged issue.

```apex
// Dynamic SOQL query that returns accounts that have a subscriber issue, but no packaged issues
Database.QueryOptions opts = Database.QueryOptions.builder()
    .withExplicitNamespace(true)
    .build();

List<Account> accounts = Database.query(
    'SELECT Id, Name FROM Account ' +
    'WHERE Id IN (SELECT Account__c FROM Issue__c) ' +
    'AND Id NOT IN (SELECT ExPackageNS__Account__c FROM ExPackageNS__Issue__c) ' +
    'SET OPTIONS :opts',
    AccessLevel.USER_MODE);
```

## Query Package and Subscriber Fields with Dynamic SOQL

Use dynamic SOQL when you need both the packaged field and the subscriber field in the same query, or when you reference a subscriber field that didn’t exist when the package was compiled. Static SOQL can reference only fields that existed when the packaged class was compiled, so it fails at compile time when it selects both an unqualified field and its namespace-qualified counterpart, even if `SET OPTIONS` is present.

In this example, the subscriber’s local `Age__c` field doesn’t exist when the package is compiled, so the `Database.query` method queries both fields dynamically.



```apex
Database.QueryOptions opts = Database.QueryOptions.builder()
    .withExplicitNamespace(true)
    .build();

// Age__c -> subscriber-local field
// ExPackageNS__Age__c -> packaged field
List<Account> results = Database.query(
    'SELECT Id, Name, Age__c, ExPackageNS__Age__c FROM Account SET OPTIONS :opts',
    AccessLevel.USER_MODE
);
```

In this example, only the subscriber’s local field is queried.



```apex
Database.QueryOptions opts = Database.QueryOptions.builder()
    .withExplicitNamespace(true)
    .build();

// Age__c resolves to the subscriber field only.
List<Account> results = Database.query(
    'SELECT Id, Age__c FROM Account SET OPTIONS :opts'
);
```

## Considerations

Review these considerations when working with `Database.QueryOptions` and the `SET OPTIONS` clause in dynamic SOQL queries.

- Place `SET OPTIONS` after other query clauses, such as `WHERE`, `GROUP BY`, `ORDER BY`, `LIMIT`, and `OFFSET`, and before `FOR UPDATE`.
- Put `SET OPTIONS` on the outermost query only. Nested queries inherit the outer options for explicit namespace resolution.
- Use the `:optionsVariable` bind syntax in Apex only. It isn’t supported when you run SOQL directly through REST API or SOAP API.
- In dynamic SOQL, resolve the bind directly to a `Database.QueryOptions` variable. Don’t use expressions, such as `:wrapper.opts` or `:getOpts()`.
- Construct `Database.QueryOptions` only through `Database.QueryOptions.builder()`. After `build()`, the object is immutable.
- Only the `Database.QueryOptions` properties that you explicitly set are applied.
- The `explicitNamespace` option is supported only in dynamic SOQL queries. Static SOQL queries, as well as `Database.getQueryLocator` and `Database.getQueryLocatorWithBinds` queries used in Batch Apex, result in an error. As an alternative to Batch Apex, create an Apex cursor from a dynamic SOQL query with `SET OPTIONS`, and then use the cursor in a chained Queueable. For example, this Queueable class processes the cursor’s records in chunks.

```apex
public with sharing class QueryChunkingQueueable implements Queueable {
    private Database.Cursor locator;
    private Integer position;

    public QueryChunkingQueueable() {
        Database.QueryOptions opts = Database.QueryOptions.builder()
            .withExplicitNamespace(true)
            .build();
        locator = Database.getCursorWithBinds(
            'SELECT Id, Age__c, ExPackageNS__Age__c FROM Contact WHERE Age__c <= 50 SET OPTIONS :opts',
            new Map<String, Object>{ 'opts' => opts },
            AccessLevel.USER_MODE);
        position = 0;
    }

    public void execute(QueueableContext ctx) {
        Integer remainingRows = locator.getNumRecords() - position;
        if (remainingRows == 0) {
            return; // Nothing to do
        }

        // Take the minimum of batch size and remaining rows to avoid over-fetching
        Integer fetchSize = Math.min(200, remainingRows);

        List<Contact> scope = locator.fetch(position, fetchSize);

        // do something, like archive or delete the scope list records

        // Increment the position
        position += fetchSize;

        if (position < locator.getNumRecords()) {
            // process the next chunk
            System.enqueueJob(this);
        }
    }
}
```

## Error Handling

This table details some possible exceptions that can occur when working with `Database.QueryOptions` and builder options in Apex.

| Error Type   | Condition                                                                                                       | Exception               |
| ------------ | --------------------------------------------------------------------------------------------------------------- | ----------------------- |
| Compile-time | Bind variable isn’t of type `Database.QueryOptions`.                                                            | Compile error           |
| Runtime      | Null `Database.QueryOptions` passed to `SET OPTIONS`.                                                           | `System.QueryException` |
| Runtime      | Apex class API version is below the minimum required for a builder option.                                      | `System.QueryException` |
| Runtime      | `explicitNamespace` set in a static SOQL query.                                                                 | `System.QueryException` |
| Runtime      | `explicitNamespace` set in a `Database.getQueryLocator` or `Database.getQueryLocatorWithBinds` Batch Apex query | `System.QueryException` |

**See Also**

- [Namespace Prefix](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-namespace-prefix.md)
- [Dynamic SOQL](https://developer.salesforce.com/docs/platform/apex-dev/references/dynamic/apex-dynamic-soql.md)
- [Queueable Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-queueing-jobs.md)
- [_Apex Reference Guide_: Database.QueryOptions Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Database_QueryOptions.htm)
- [_Apex Reference Guide_: Database.QueryOptionsBuilder Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Database_QueryOptionsBuilder.htm)
- [_SOQL and SOSL Reference_: SET OPTIONS](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_set_options.htm)
