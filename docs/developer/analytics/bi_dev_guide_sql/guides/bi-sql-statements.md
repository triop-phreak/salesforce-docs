---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5224651b597b2136ca0c425d3f91cafcae97909947df09c8de127e051bd8ca4
title: SQL Statements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-statements.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-statements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83ab3a810b1653f11e85d75f4505dfa33202c49f9eba234e4c45e2fb302e5c90
products:
  - CRM Analytics
---

# SQL Statements

Use a SQL statement to access and perform operations on data from one or more tables in your database.

A statement is made up of a series of clauses. It must include the keywords `SELECT` and `FROM`. `SELECT` indicates which columns to retrieve, and `FROM` indicates which tables the columns are in. A statement follows this syntax:

```nolang
SELECT COLUMN_NAME FROM TABLE_NAME
```

**note:** Einstein Analytics SQL does not support the use of `*` with the `SELECT` clause. You must specify which columns to retrieve.

- **[SELECT Clause](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-select.md)**


    The `SELECT` clause retrieves columns from a table.
