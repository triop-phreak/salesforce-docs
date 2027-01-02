---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ed7705176f7add213ac0d5285c7cad05ba67f8cca17553ba93159826e799b30
title: DROP TABLE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/tableau-sql-commands/drop-table.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/drop-table.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64bc954cefe4810137fa1052a5bb77a104608b49cc7db1edf1e034f8e131682f
products:
  - Data 360
---
# DROP TABLE

**Applies to:** ❌ Data 360 SQL ✅ Tableau Hyper API

Remove a table.

## Syntax

```sql
DROP TABLE [ IF EXISTS ] <name> [, ...] [ CASCADE | RESTRICT ]
```

## Description

`DROP TABLE` removes one or more tables from the database. To empty
a table of rows without destroying the table, use [DELETE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/delete.md)
or [TRUNCATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/truncate.md).

## Parameters

- `IF EXISTS`

  - : Do not throw an error if the table does not exist.

- `<name>`

  - : The name (optionally schema-qualified) of the table to drop.

- `CASCADE`

  - : Automatically drop objects that depend on the table (such as views),
    and in turn all objects that depend on those objects.

- `RESTRICT`

  - : Refuse to drop the table if any objects depend on it. This is the
    default.

## Examples

To destroy two tables, `films` and `distributors`:

```sql
    DROP TABLE films, distributors;
```

## Compatibility

This command conforms to the SQL standard, except that the standard only
allows one table to be dropped per command, and apart from the
`IF EXISTS` option, which is a Hyper extension (also available in
PostgreSQL).
