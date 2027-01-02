---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 885ab0d38a166b508018ff744cd644d15507c1236a975add9d9ed5ed61e008e5
title: data update bulk
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/data/cli_reference_data_update_bulk.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_data_update_bulk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7b6c0349bbe37b8b735964e66de01257ca10fbd630250a56ed6ecba24d6d7eb
products:
  - Salesforce Platform
---


# data update bulk

Bulk update records to an org from a CSV file. Uses Bulk API 2.0.

## Description for data update bulk

You can use this command to update millions of Salesforce object records based on a file in comma-separated values (CSV) format.

All the records in the CSV file must be for the same Salesforce object. Specify the object with the `--sobject` flag. The first column of every line in the CSV file must be an ID of the record you want to update. The CSV file can contain only existing records; if a record in the file doesn't currently exist in the Salesforce object, the command fails. Consider using "sf data upsert bulk" if you also want to insert new records.

Bulk updates can take a while, depending on how many records are in the CSV file. If the command times out, the command displays the job ID. To see the status and get the results of the job, run "sf data update resume" and pass the job ID to the --job-id flag.

For information and examples about how to prepare your CSV files, see "Prepare Data to Ingest" in the "Bulk API 2.0 and Bulk API Developer Guide" (https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/datafiles_prepare_data.htm).

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--column-delimiter` | N/A | **Type:** Value<br>**Valid Values:** `BACKQUOTE`, `CARET`, `COMMA`, `PIPE`, `SEMICOLON`, `TAB`<br><br>Column delimiter used in the CSV file. |
| `--file` | `-f` | **Type:** Value<br>**Required**<br><br>CSV file that contains the Salesforce object records you want to update. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--line-ending` | N/A | **Type:** Value<br>**Valid Values:** `CRLF`, `LF`<br><br>Line ending used in the CSV file. Default value on Windows is `CRLF`; on macOS and Linux it's `LF`. |
| `--sobject` | `-s` | **Type:** Value<br>**Required**<br><br>API name of the Salesforce object, either standard or custom, which you are updating. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--wait` | `-w` | **Type:** Value<br><br>Time to wait for the command to finish, in minutes. |

## Examples for data update bulk

Update Account records from a CSV-formatted file into an org with alias "my-scratch"; if the update doesn't complete in 10 minutes, the command ends and displays a job ID:

```shell
sf data update bulk --file accounts.csv --sobject Account --wait 10 --target-org my-scratch
```

