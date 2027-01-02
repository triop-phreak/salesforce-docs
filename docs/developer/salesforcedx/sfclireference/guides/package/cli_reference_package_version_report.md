---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdaf8ea5f50bd2ee0967184a5fb93edfc02bed704567c9c68431653c3535ea69
title: package version report
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/package/cli_reference_package_version_report.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package_version_report.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83eb6d35cace048989ff58a2673d584564d9c4086b31efc4a8c16ab5fdf9ffd7
products:
  - Salesforce Platform
---


# package version report

Retrieve details about a package version in the Dev Hub org.

## Description for package version report

To update package version values, run "sf package version update".

## Aliases for package version report

`force:package:version:report`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--package` | `-p` | **Type:** Value<br>**Required**<br><br>ID (starts with 04t) or alias of the package to retrieve details for. |
| `--target-dev-hub` | `-v` | **Type:** Value<br>**Required**<br><br>Username or alias of the Dev Hub org. Not required if the `target-dev-hub` configuration variable is already set. |
| `--verbose` | N/A | **Type:** Boolean<br><br>Display extended package version details. |

## Examples for package version report

Retrieve details about the package version with the specified ID from your default Dev Hub org:

```shell
sf package version report --package 04t...
```

Retrieve details about the package version with the specified alias (that contains spaces) from the Dev Hub org with username devhub@example.com:

```shell
sf package version report --package "Your Package Alias" --target-dev-hub devhub@example.com
```

