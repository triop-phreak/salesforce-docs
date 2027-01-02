---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 444825c65d19606959b4eb7b8485f3565f3f64fe54bc5b3ab88f3d4e403bfc0b
title: SQL Commands for Tableau Hyper API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/tableau-sql-commands/tableau-sql-commands-context.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/tableau-sql-commands-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ec9a2b38bd5c52349a1413c5300832293ba9b34fe07e43ebed7794eb3ef181f
products:
  - Data 360
---
# SQL Commands for Tableau Hyper API

**Applies to:** ❌ Data 360 SQL ✅ Tableau Hyper API

Check out these SQL commands that perform write operations.

For more information about write operations in Tableau Hyper API, see [Execute SQL Commands](https://tableau.github.io/hyper-db/docs/guides/sql_commands/).

The Hyper API SQL commands can be grouped into these categories:

- Data modification commands: Using [INSERT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/insert.md),
   [UPDATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/update.md), [DELETE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/delete.md), and [TRUNCATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/truncate.md),
   one can change the data stored inside a table.
   Furthermore, [COPY FROM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/copy-from.md) copies data directly from
   an external file (e.g., a CSV or Parquet file) into a
   table.
   When combined with [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select.md) queries, one can also use
   those commands to, e.g., materialize the results of complex
   analytical computations.
- Data definition commands: For defining the tables / schemas / etc., Tableau
   Hyper API supports [CREATE DATABASE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/create-database.md),
   [CREATE SCHEMA](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/create-schema.md), [CREATE TABLE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/create-table.md) and
   [CREATE TABLE AS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/create-table-as.md).
   To modify ("alter") and delete ("drop") them, use [ALTER SCHEMA](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/alter-schema.md),
   [ALTER TABLE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/alter-table.md), [DROP TABLE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/drop-table.md),
   [DROP SCHEMA](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/drop-schema.md), and [DROP DATABASE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/drop-database.md).
- Support statements for prepared statements: [PREPARE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/prepare.md)
   can pre-compile a query, including placeholder parameters. A
   prepared query can later on be executed through
   [EXECUTE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/execute.md), giving specific values for the parameters.
   [DEALLOCATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/deallocate.md) deallocates a given query.
- Statements to work with [External Formats](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/external/external-files.md):
   [CREATE EXTERNAL TABLE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/create-external-table.md), and [COPY TO](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/copy-to.md).
- [EXPLAIN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/explain.md) provides a query plan and metadata about SQL queries.
