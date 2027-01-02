---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2eb475bc60a087f3567029b43b3f478cad33e1d4542d035934ce379b56fcaecc
title: data update record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/data/cli_reference_data_update_record.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_data_update_record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca3bb08e875f4ad04d8ded7037bf248206184fb15845bd83c3a6b59f34c233e1
products:
  - Salesforce Platform
---


# data update record

Updates a single record of a Salesforce or Tooling API object.

## Description for data update record

Specify the record you want to update with either its ID or with a list of field-value pairs that identify the record. If your list of fields identifies more than one record, the update fails; the error displays how many records were found.

When using field-value pairs for both identifying the record and specifiyng the new field values, use the format &lt;fieldName&gt;=&lt;value&gt;. Enclose all field-value pairs in one set of double quotation marks, delimited by spaces. Enclose values that contain spaces in single quotes.

This command updates a record in Salesforce objects by default. Use the --use-tooling-api flag to update a Tooling API object.

## Aliases for data update record

`force:data:record:update`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--record-id` | `-i` | **Type:** Value<br><br>ID of the record you’re updating. |
| `--skip-assignment-rules` | N/A | **Type:** Boolean<br><br>Don't apply active assignment rules when updating the record; applies to Account, Case, and Lead records. |
| `--sobject` | `-s` | **Type:** Value<br>**Required**<br><br>API name of the Salesforce or Tooling API object that contains the record you're updating. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--use-tooling-api` | `-t` | **Type:** Boolean<br><br>Use Tooling API so you can update a record in a Tooling API object. |
| `--values` | `-v` | **Type:** Value<br>**Required**<br><br>Fields that you're updating, in the format of &lt;fieldName&gt;=&lt;value&gt; pairs. |
| `--where` | `-w` | **Type:** Value<br><br>List of &lt;fieldName&gt;=&lt;value&gt; pairs that identify the record you want to update. |

## Examples for data update record

Update the Name field of an Account record with the specified (truncated) ID:

```shell
sf data update record --sobject Account --record-id 001D0 --values "Name=NewAcme"
```

Update the Name field of an Account record whose current name is 'Old Acme':

```shell
sf data update record --sobject Account --where "Name='Old Acme'" --values "Name='New Acme'"
```

Update the Name and Website fields of an Account record with the specified (truncated) ID:

```shell
sf data update record --sobject Account --record-id 001D0 --values "Name='Acme III' Website=www.example.com"
```

Update the ExpirationDate field of a record of the Tooling API object TraceFlag using the specified (truncated) ID:

```shell
sf data update record -t --sobject TraceFlag --record-id 7tf170000009cUBAAY --values "ExpirationDate=2017-12-01T00:58:04.000+0000"
```

