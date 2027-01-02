---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3867885fdf49b01d73bf67821c6a78823e735831f30827fbe1ae8c481e5c10a
title: External Locations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/external/external-location.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/external-location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74541c3df24519aae47c620dddb27fc26c637a67952a27524013d1d010a9e2e3
products:
  - Data 360
---
# External Locations

**Applies to:** ❌ Data 360 SQL ✅ Tableau Hyper API

To specify the location where external data is read, use one of:

```sql
'file_system_path'
'amazon_s3_uri'
s3_location('amazon_s3_uri'
    [, access_key_id => 'text', secret_access_key => 'text' [, session_token => 'text'] ]
    [, region => 'text']
)
ARRAY[ <source_location> [, ...] ]
```

This location can be a path in the file system of the Hyper server (not the client\!) or an Amazon S3 URI. For example, `s3://mybucket/path/to/myfile.csv`.

## Local files

```sql
SELECT * FROM external('path/to/data.parquet')
```

Using a file system path instructs the server to directly read from a file. The files must reside on or be accessible to the database server machine, not the client. They must be accessible to and readable by the user, not the client. The name must be specified from the viewpoint of the server.

## Amazon S3

```sql
SELECT * FROM external(
    s3_location(
        's3://mybucket/mydirectory/products.parquet',
        access_key_id => 'ACCESSKEYID12EXAMPLE',
        secret_access_key => 'sWfssWSmnME5X/36dsf3G/cbyDzErEXAMPLE123',
        region => 'us-east-1'
    )
)
```

In the case of an Amazon S3 URI, you can use the extended syntax `s3_location(...)` to specify credentials and optionally a bucket region. The specified credentials can be empty if used for buckets with anonymous access.

If no bucket region is specified, Data 360 SQL infers the bucket region. In this case, the specified credentials must have permissions for the `HeadBucket` S3 request.

Data 360 SQLs read capabilities from Amazon S3 are highly optimized. They use techniques such as concurrent requests, request hedging, and prefetching. For maximum performance, ensure a high network bandwidth to Amazon S3. For example, run Data 360 SQL on an AWS EC2 instance.

## Microsoft Azure Blob Storage

```sql
SELECT * FROM external(
    azure_location(
        'abfss://container@account.dfs.core.windows.net/products.parquet', sas_token => 'secret-sas-token'
    )
)
```

To access data stored on Microsoft Azure Blob Storage, use the `azure_location` syntax. Data 360 SQL supports the `DFS` and `BLOB` endpoints and supports these Azure URL formats.

- `abfss://container@account.dfs.core.windows.net/...`
- `https://account.dfs.core.windows.net/container/...`
- `https://account.blob.core.windows.net/container/...`
- Hyper supports the non-SSL version of the URLs `http://` and `abfs://`, and it establishes SSL encrypted connections.

## Multiple files

```sql
SELECT * FROM external(
    ARRAY['data/2022/sales.parquet', 'data/2023/sales.parquet']
)
```

The `ARRAY[ <source_location> [, ...] ]` syntax can be used to read rows from multiple source locations. Rows are read from all source locations, and the union of all rows from all input files will be returned. All source locations in this list must share the same file format. The list can contain S3 locations, local files, or any other file locations.

Don’t mix different external formats in one invocation of `external` or in one external table. To scan data from different formats at the same time or to scan data in the same format but with different format options, use one `external` function or external table per format and combine the results with `UNION ALL`. This example combines two parquet files with two CSV files.

```sql
-- products1.parquet and products2.parquet both contain the columns (name text, price int)
SELECT name, price FROM external(ARRAY['products1.parquet', 'products2.parquet'])
UNION ALL
SELECT name, price FROM external('products3.csv', COLUMNS => DESCRIPTOR(name text, price int), DELIMITER => ';')
UNION ALL
SELECT name, price FROM external('products4.csv', COLUMNS => DESCRIPTOR(name text, discount double precision, price int), DELIMITER => '|')
```

The two parquet files can be scanned with one invocation of `external`. The CSV files have a different schema and different delimiters, so they’re scanned separately. The example combines `'products4.csv'` with the rest, even though it has an additional column `discount`, because this column isn’t selected.
