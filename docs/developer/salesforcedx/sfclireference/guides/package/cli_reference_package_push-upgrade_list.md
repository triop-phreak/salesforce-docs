---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4420be04ba6a595c6fdc852d2bb0f272d6f0a598e790e4af3f6f9b9beac91b2
title: package push-upgrade list
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/package/cli_reference_package_push-upgrade_list.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package_push-upgrade_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eea4bde4abc0811c9820896abdc9bd5b1a5c6bf79b960902b27e442ffb4a702e
products:
  - Salesforce Platform
---


# package push-upgrade list

Lists the status of push upgrade requests for a given package.

## Description for package push-upgrade list

Shows the details of each request to create a push upgrade in the Dev Hub org.

All filter parameters are applied using the AND logical operator (not OR).

To get information about a specific request, run "sf package pushupgrade report" and supply the request ID.

## Aliases for package push-upgrade list

`force:package:push-upgrade:list`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--package` | `-p` | **Type:** Value<br>**Required**<br><br>Package ID (starts with 033) of the package that you want push upgrade information for. |
| `--scheduled-last-days` | `-l` | **Type:** Value<br><br>Number of days in the past for which to display the list of push upgrade requests that were scheduled. Used to filter the list output to only recently scheduled push upgrades. |
| `--show-push-migrations-only` | N/A | **Type:** Boolean<br><br>Display only push upgrade requests for package migrations. |
| `--status` | `-s` | **Type:** Value<br>**Valid Values:** `Created`, `Cancelled`, `Pending`, `In Progress`, `Failed`, `Succeeded`<br><br>Status used to filter the list output Valid values are: Created, Canceled, Pending, In Progress, Failed, or Succeeded |
| `--target-dev-hub` | `-v` | **Type:** Value<br>**Required**<br><br>Username or alias of the Dev Hub org. Not required if the `target-dev-hub` configuration variable is already set. |

## Examples for package push-upgrade list

List all package push upgrade requests in the specified Dev Hub org:

```shell
sf package push-upgrade list --package 033xyz --target-dev-hub myHub
```

List all package push upgrade requests in the specified Dev Hub org scheduled in the last 30 days:

```shell
sf package push-upgrade list --package 033xyz --scheduled-last-days 30 --target-dev-hub myHub
```

List all package push upgrade with a status Succeeded:

```shell
sf package push-upgrade list --package 033xyz --status Succeeded
```

List all package push upgrade with a status Failed:

```shell
sf package push-upgrade list --package 033xyz --status Failed
```

