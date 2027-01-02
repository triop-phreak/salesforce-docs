---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a250039c2599c11cb03b0b37c0e746fdfca0c797632bf0cc1241d6a6ab2d2ce
title: data get record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/data/cli_reference_data_get_record.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_data_get_record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03b4f403ebb11e6022f5f159e0f4ad91763050f2d6896f8a4e8a5bfeeb9a006e
products:
  - Salesforce Platform
---


# data get record

Retrieve and display a single record of a Salesforce or Tooling API object.

## Description for data get record

Specify the record you want to retrieve with either its ID or with a list of field-value pairs that identify the record. If your list of fields identifies more than one record, the command fails; the error displays how many records were found.

When specifying field-value pairs, use the format &lt;fieldName&gt;=&lt;value&gt;. Enclose all field-value pairs in one set of double quotation marks, delimited by spaces. Enclose values that contain spaces in single quotes.

The command displays all the record's fields and their values, one field per terminal line. Fields with no values are displayed as "null".

This command retrieves a record from Salesforce objects by default. Use the --use-tooling-api flag to retrieve from a Tooling API object.

## Aliases for data get record

`force:data:record:get`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--record-id` | `-i` | **Type:** Value<br><br>ID of the record you’re retrieving. |
| `--sobject` | `-s` | **Type:** Value<br>**Required**<br><br>API name of the Salesforce or Tooling API object that you're retrieving a record from. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--use-tooling-api` | `-t` | **Type:** Boolean<br><br>Use Tooling API so you can retrieve a record from a Tooling API object. |
| `--where` | `-w` | **Type:** Value<br><br>List of &lt;fieldName&gt;=&lt;value&gt; pairs that identify the record you want to display. |

## Examples for data get record

Retrieve and display a record from Account with the specified (truncated) ID:

```shell
sf data get record --sobject Account --record-id 00180XX
```

Retrieve a record from Account whose name equals "Acme":

```shell
sf data get record --sobject Account --where "Name=Acme"
```

Retrieve a record from Account identified with two field values, one that contains a space; the command uses the org with alias "my-scratch":

```shell
sf data get record --sobject Account --where "Name='Universal Containers' Phone='(123) 456-7890'" --target-org myscratch
```

Retrieve a record from the Tooling API object TraceFlag with the specified (truncated) ID:

```shell
sf data get record --use-tooling-api --sobject TraceFlag --record-id 7tf8c
```

