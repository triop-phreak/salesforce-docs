---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96f45518fe8c6ebe42408c4e9f31897bdfcebd63947a5fa8acca331aa75603a7
title: package version create list
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/package/cli_reference_package_version_create_list.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package_version_create_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b16dacbdfe09a68108268ab3c54119626a953ada313b01e5c385ff80b48e69c2
products:
  - Salesforce Platform
---


# package version create list

List package version creation requests.

## Description for package version create list

Shows the details of each request to create a package version in the Dev Hub org.

All filter parameters are applied using the AND logical operator (not OR).

To get information about a specific request, run "sf package version create report" and supply the request ID.

## Aliases for package version create list

`force:package:version:create:list`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--created-last-days` | `-c` | **Type:** Value<br><br>Number of days since the request was created, starting at 00:00:00 of first day to now. Use 0 for today. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--show-conversions-only` | N/A | **Type:** Boolean<br><br>Filter the list output to display only converted package version. |
| `--status` | `-s` | **Type:** Value<br>**Valid Values:** `Queued`, `InProgress`, `Success`, `Error`<br><br>Status of the version creation request, used to filter the list. |
| `--target-dev-hub` | `-v` | **Type:** Value<br>**Required**<br><br>Username or alias of the Dev Hub org. Not required if the `target-dev-hub` configuration variable is already set. |
| `--verbose` | N/A | **Type:** Boolean<br><br>Displays additional information at a slight performance cost, such as the version name and number for each package version create request. |

## Examples for package version create list

List all package version creation requests in your default Dev Hub org:

```shell
sf package version create list
```

List package version creation requests from the last 3 days in the Dev Hub org with username devhub@example.com:

```shell
sf package version create list --created-last-days 3 --target-dev-hub
```

List package version creation requests with status Error:

```shell
sf package version create list --status Error
```

List package version creation requests with status InProgress:

```shell
sf package version create list --status InProgress
```

List package version creation requests with status Success that were created today:

```shell
sf package version create list --created-last-days 0 --status Success
```

