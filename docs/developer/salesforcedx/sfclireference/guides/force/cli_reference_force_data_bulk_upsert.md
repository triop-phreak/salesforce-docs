---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ef5ed2b71f081d1fe48126a264b43f0eed5c6cae5d47778dc8168b91bfd185f
title: force data bulk upsert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/force/cli_reference_force_data_bulk_upsert.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_force_data_bulk_upsert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2675ecce0cf2ebf7bc761f02ad92adc29b84077dfaa247436d33f697506b129
products:
  - Salesforce Platform
---


# force data bulk upsert

Bulk upsert records to an org from a CSV file. Uses Bulk API 1.0.

## Description for force data bulk upsert

An upsert refers to inserting a record into a Salesforce object if the record doesn't already exist, or updating it if it does exist.

When you execute this command, it starts a job and one or more batches, displays their IDs, and then immediately returns control of the terminal to you by default. If you prefer to wait, set the --wait flag to the number of minutes; if it times out, the command outputs the IDs. Use the job and batch IDs to check the status of the job with the "sf force data bulk status" command. A single job can contain many batches, depending on the length of the CSV file.

See "Prepare CSV Files" in the Bulk API Developer Guide for details on formatting your CSV file. (https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/datafiles_csv_preparing.htm)

By default, the job runs the batches in parallel, which we recommend. You can run jobs serially by specifying the --serial flag. But don't process data in serial mode unless you know this would otherwise result in lock timeouts and you can't reorganize your batches to avoid the locks.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--external-id` | `-i` | **Type:** Value<br>**Required**<br><br>Name of the external ID field, or the Id field. |
| `--file` | `-f` | **Type:** Value<br>**Required**<br><br>CSV file that contains the records to upsert. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--serial` | `-r` | **Type:** Boolean<br><br>Run batches in serial mode. |
| `--sobject` | `-s` | **Type:** Value<br>**Required**<br><br>API name of the Salesforce object, either standard or custom, that you want to upsert records to. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--wait` | `-w` | **Type:** Value<br><br>Number of minutes to wait for the command to complete before displaying the results. |

## Examples for force data bulk upsert

Bulk upsert records to the Contact object in your default org:

```shell
sf --sobject Contact --file files/contacts.csv --external-id Id
```

Bulk upsert records to a custom object in an org with alias my-scratch and wait 5 minutes for the command to complete:

```shell
sf force data bulk upsert --sobject MyObject__c --file files/file.csv --external-id MyField__c --wait 5 --target-org my-scratch
```

