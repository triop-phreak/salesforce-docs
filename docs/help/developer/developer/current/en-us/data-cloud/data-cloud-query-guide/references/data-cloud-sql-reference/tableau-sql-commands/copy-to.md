---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 804e86c5ce7fbad56a0c3b9be32688e138eba34e7d2f2d477014fd725403a63c
title: COPY TO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/tableau-sql-commands/copy-to.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/copy-to.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1197c61d0141031b9ae0d3d3e2b75c056df05865fba789596544a2195665cef
products:
  - Data 360
---
# COPY TO

**Applies to:** ❌ Data 360 SQL ✅ Tableau Hyper API

Copy data from a SQL query to a file.

## Syntax

```sql
COPY { <table_name> [ (<column_name> [, ...] ) ] | ( <query> ) }
  TO <target_location>
  [ WITH (<option> [, ...]) ]
```

where `<option>` can be one of:

```sql
FORMAT => <format_name>
<format_specific_option> => <value>
```

## Description

`COPY TO` copies the content of a Hyper database table to one or
more files, overriding existing files if there are any.

If a column list is specified, only those specified columns will
be written, in the order they appear in the column list.

Depending on the target location, Hyper will write data, e.g., to a
local file or an AWS S3 bucket. More information on the available
locations can be found in [External Locations](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/external/external-location.md).

## Parameters

- `<table_name>`

  - : The name (optionally database- or schema-qualified) of an existing
    table.

- `<column_name>`

  - : An optional list of columns to be copied. If no column list is
    specified, all columns of the table will be copied.

- `<query>`

  - : A [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select.md) command, [VALUES](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/values.md) command or any other SQL query.

- `<target_location>`

  - : Location to write the data to. See [External Location](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/external/external-location.md)
    documentation for more information.

- `FORMAT => format_name`

  - : Selects the data format to be written. This option can be omitted in
    case the format can be inferred from the file extension. Supported
    formats are depicted in detail in
    [External Formats](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/external/external-formats.md).

- `format_specific_option => value`

  - : A format-specific option. The available options for each respective
    format can be found in [External Formats](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/external/external-formats.md).

## Examples

Copy a table to a CSV file in the working directory of the Hyper server,
having a custom delimiter. The schema of the CSV file will be the same
as the schema of the table `products`:

```sql
COPY products TO './products.csv' WITH ( FORMAT => 'csv', DELIMITER => '|' )
```

Same but writing to multiple CSV files (assume the table `products` is
large enough so that the resulting CSV file will be larger than 500000
bytes):

```sql
COPY products to './products.csv'
WITH ( FORMAT => 'csv', max_file_size => 500000 )
```

Copy to an Apache Parquet file to Amazon S3 using empty credentials and
inferring the bucket region. The file format is inferred from the file
extension:

```sql
COPY products TO s3_location(
    's3://mybucket/mydirectory/products.parquet',
    access_key_id => '',
    secret_access_key => ''
)
```

Same but with explicit Amazon S3 credentials and bucket region:

```sql
COPY products
TO s3_location(
    's3://mybucket/mydirectory/products.parquet',
    access_key_id => 'ACCESSKEYID12EXAMPLE',
    secret_access_key => 'sWfssWSmnME5X/36dsf3G/cbyDzErEXAMPLE123',
    region => 'us-east-1'
)
```

Instead of copying the table `products` as a whole, use a query instead
to do whatever operation is needed:

```sql
COPY (SELECT name FROM products ORDER BY price LIMIT 100)
TO s3_location(
    's3://mybucket/mydirectory/cheap_products.parquet',
    access_key_id => 'ACCESSKEYID12EXAMPLE',
    secret_access_key => 'sWfssWSmnME5X/36dsf3G/cbyDzErEXAMPLE123',
    region => 'us-east-1'
)
```

## Notes

Files named in a `COPY` command are written directly by the server, not by
the client application. Therefore, they must reside on or be accessible
to the database server machine, not the client. They must be accessible
to and writable by the Hyper user (the user ID the server runs as), not
the client.

`COPY` input and output is affected by [date_style](https://tableau.github.io/hyper-db/docs/hyper-api/connection/#date_style).

`COPY` stops operation at the first error.

Hyper also supports the PostgreSQL syntax of the `COPY` command, which
is slightly different from the syntax depicted here. This is only
supported for PostgreSQL compatibility. When writing SQL for Hyper, we
recommend using the syntax documented here.
