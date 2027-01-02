---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c8f6b5b2dae5f0fc65728e6568b988436c09b67659029a69055b5fd47d63cce
title: Add Comments to Your SQL Statements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/guides/get-started-dc-sql/sql-comments.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/guide/sql-comments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbd28efcd7880456b93fe4ad9e95144636ef425e90ef502ae264ecb8743db142
products:
  - Data 360
---
# Add Comments to Your SQL Statements

Adding comments to SQL statements helps make the SQL queries more readable. Comments aren’t executed as part of the SQL query.

To comment out a single line, or part of a line, use `--` at the beginning of a line or in the middle of a line.

For example, these two lines are comments.

```
-- This line is a comment, and the line below is commented out as well.
-- SELECT * from ssot__Individual__dlm
```

To add a multiline comment, enclose the block between `/*` and `*/` characters.

For example, this entire block is commented out.

```
/*
 Multi-line comment block.
 Useful to add some notes about the SQL query.
*/

```
