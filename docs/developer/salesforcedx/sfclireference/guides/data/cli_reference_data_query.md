---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4dfb48faaf38607bfff4adc8790104b641d4f65c7386ef32ceada8c56d887c3c
title: data query
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/data/cli_reference_data_query.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_data_query.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63fdcdc8a08c6fc56446d8147c1c240fd52ed0d76733a75801888f2cc802d0d1
products:
  - Salesforce Platform
---


# data query

Execute a SOQL query.

## Description for data query

Specify the SOQL query at the command line with the --query flag or read the query from a file with the --file flag.

If your query returns more than 10,000 records, prefer to use the `sf data export bulk` command instead. It runs the query using Bulk API 2.0, which has higher limits than the default API used by the command.

## Aliases for data query

`force:data:soql:query`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--all-rows` | N/A | **Type:** Boolean<br><br>Include deleted records. By default, deleted records are not returned. |
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--file` | `-f` | **Type:** Value<br><br>File that contains the SOQL query. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--output-file` | N/A | **Type:** Value<br><br>File where records are written; only CSV and JSON output formats are supported. |
| `--query` | `-q` | **Type:** Value<br><br>SOQL query to execute. |
| `--result-format` | `-r` | **Type:** Value<br>**Valid Values:** `human`, `csv`, `json`<br>**Default value:** `human`<br><br>Format to display the results; the --json flag overrides this flag. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--use-tooling-api` | `-t` | **Type:** Boolean<br><br>Use Tooling API so you can run queries on Tooling API objects. |

## Examples for data query

Specify a SOQL query at the command line; the command uses your default org:

```shell
sf data query --query "SELECT Id, Name, Account.Name FROM Contact"
```

Read the SOQL query from a file called "query.txt" and write the CSV-formatted output to a file; the command uses the org with alias "my-scratch":

```shell
sf data query --file query.txt --output-file output.csv --result-format csv --target-org my-scratch
```

Use Tooling API to run a query on the ApexTrigger Tooling API object:

```shell
sf data query --query "SELECT Name FROM ApexTrigger" --use-tooling-api
```

