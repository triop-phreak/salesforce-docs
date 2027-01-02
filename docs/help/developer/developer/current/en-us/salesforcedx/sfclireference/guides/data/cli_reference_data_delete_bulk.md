---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dbc88282b243c9d43a2ce782529d88cd48d21800063936366ecdae6c397849b
title: data delete bulk
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/data/cli_reference_data_delete_bulk.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_data_delete_bulk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59cf87baed9af57834d05c08aa75461a20c49861ae3110c377956fb4e5e02875
products:
  - Salesforce Platform
---


# data delete bulk

Bulk delete records from an org using a CSV file. Uses Bulk API 2.0.

## Description for data delete bulk

The CSV file must have only one column ("Id") and then the list of record IDs you want to delete, one ID per line.

When you execute this command, it starts a job, displays the ID, and then immediately returns control of the terminal to you by default. If you prefer to wait, set the --wait flag to the number of minutes; if it times out, the command outputs the IDs. Use the job ID to check the status of the job with the "sf data delete resume" command.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--file` | `-f` | **Type:** Value<br>**Required**<br><br>CSV file that contains the IDs of the records to update or delete. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--hard-delete` | N/A | **Type:** Boolean<br><br>Mark the records as immediately eligible for deletion by your org. If you don't specify this flag, the deleted records go into the Recycle Bin.<br><br>You must have the "Bulk API Hard Delete" system permission to use this flag. The permission is disabled by default and can be enabled only by a system administrator. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--line-ending` | N/A | **Type:** Value<br>**Valid Values:** `CRLF`, `LF`<br><br>Line ending used in the CSV file. Default value on Windows is `CRLF`; on macOS and Linux it's `LF`. |
| `--sobject` | `-s` | **Type:** Value<br>**Required**<br><br>API name of the Salesforce object, either standard or custom, that you want to update or delete records from. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--wait` | `-w` | **Type:** Value<br><br>Number of minutes to wait for the command to complete before displaying the results. |

## Examples for data delete bulk

Bulk delete Account records from your default org using the list of IDs in the "files/delete.csv" file:

```shell
sf data delete bulk --sobject Account --file files/delete.csv
```

Bulk delete records from a custom object in an org with alias my-scratch and wait 5 minutes for the command to complete:

```shell
sf data delete bulk --sobject MyObject__c --file files/delete.csv --wait 5 --target-org my-scratch
```

