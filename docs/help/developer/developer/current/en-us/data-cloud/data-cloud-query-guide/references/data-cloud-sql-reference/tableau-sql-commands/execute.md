---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17e4e051bba18c044cd5c1201be7709286885eaae46f2d09193ac9bc7fa4f151
title: EXECUTE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/tableau-sql-commands/execute.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/execute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13e0fd42e41ea90eea7fa3d3f9b9040e19254a099ade1e739f8cd0408fbc07b1
products:
  - Data 360
---
# EXECUTE

**Applies to:** ❌ Data 360 SQL ✅ Tableau Hyper API

Execute a prepared statement.

## Syntax

```sql
EXECUTE <name> [ (<parameter> [, ...]) ]
```

## Description

`EXECUTE` is used to execute a previously prepared statement. Since
prepared statements only exist for the duration of a session, the
prepared statement must have been created by a [`PREPARE`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/prepare.md)
statement executed earlier in the current session.

If the `PREPARE` statement that created the statement specified some
parameters, a compatible set of parameters must be passed to the
`EXECUTE` statement, or else an error is raised. Note that (unlike
functions) prepared statements are not overloaded based on the type or
number of their parameters; the name of a prepared statement must be
unique within a database session.

For more information on the creation and usage of prepared statements,
see [PREPARE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/prepare.md).

## Parameters

- `<name>`

  - : The name of the prepared statement to execute.

- `<parameter>`

  - : The actual value of a parameter to the prepared statement. This must
    be an expression yielding a value that is compatible with the data
    type of this parameter, as was determined when the prepared
    statement was created.

## Examples

Examples are given in the [Examples](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/prepare.md#examples) section of the
[PREPARE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/prepare.md) statement.

## Compatibility

The SQL standard includes an `EXECUTE` statement, but it is only for use
in embedded SQL. This version of the `EXECUTE` statement also uses a
somewhat different syntax, derived from PostgreSQL.
