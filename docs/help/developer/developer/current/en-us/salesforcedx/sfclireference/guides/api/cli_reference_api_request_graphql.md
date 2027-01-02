---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bfef196ca357e98a0eea60402e3f16d1874b1b0be6e526ebd3034d0c1a7c589
title: api request graphql
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/api/cli_reference_api_request_graphql.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_api_request_graphql.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81c7dec911a4332d219d2e2d31d2a5c97e6755a4b301a269bfbf59f43554fdf7
products:
  - Salesforce Platform
---


# api request graphql

Execute a GraphQL statement.

## Description for api request graphql

Specify the GraphQL statement with the "--body" flag, either directly at the command line or with a file that contains the statement. You can query Salesforce records using a "query" statement or use mutations to modify Salesforce records.

This command uses the GraphQL API to query or modify Salesforce objects. For details about the API, and examples of queries and mutations, see https://developer.salesforce.com/docs/platform/graphql/guide/graphql-about.html.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--body` | N/A | **Type:** Value<br>**Required**<br><br>File or content with the GraphQL statement. Specify "-" to read from standard input. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--include` | `-i` | **Type:** Boolean<br><br>Include the HTTP response status and headers in the output. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--stream-to-file` | `-S` | **Type:** Value<br><br>Stream responses to a file. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for api request graphql

Execute a GraphQL query on the Account object by specifying the query directly to the "--body" flag; the command uses your default org:

```shell
sf api request graphql --body "query accounts { uiapi { query { Account { edges { node { Id \n Name { value } } } } } } }"
```

Read the GraphQL statement from a file called "example.txt" and execute it on an org with alias "my-org":

```shell
sf api request graphql --body example.txt --target-org my-org
```

Pipe the GraphQL statement that you want to execute from standard input to the command:

```shell
echo graphql | sf api request graphql --body -
```

Write the output of the command to a file called "output.txt" and include the HTTP response status and headers:

```shell
sf api request graphql --body example.txt --stream-to-file output.txt --include
```

