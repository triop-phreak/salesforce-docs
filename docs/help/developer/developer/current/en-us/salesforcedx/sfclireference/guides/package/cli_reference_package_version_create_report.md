---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 383e60b2090719812fc4027f2265ff0843ca7fb06588b8ca0162e705e00b4ad6
title: package version create report
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/package/cli_reference_package_version_create_report.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package_version_create_report.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97e879aafe8b11ee046f05bb177183cc31117ae2a82f7e1c90ecec3c0651aa24
products:
  - Salesforce Platform
---


# package version create report

Retrieve details about a package version creation request.

## Description for package version create report

Specify the request ID for which you want to view details. If applicable, the command displays errors related to the request.

To show all requests in the org, run "sf package version create list".

## Aliases for package version create report

`force:package:version:create:report`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--package-create-request-id` | `-i` | **Type:** Value<br>**Required**<br><br>ID (starts with 08c) of the package version creation request you want to display. |
| `--target-dev-hub` | `-v` | **Type:** Value<br>**Required**<br><br>Username or alias of the Dev Hub org. Not required if the `target-dev-hub` configuration variable is already set. |

## Examples for package version create report

Retrieve details about the package version creation request with the specified ID; uses your default Dev Hub org:

```shell
sf package version create report --package-create-request-id 08c...
```

Retrieve details about the specified package version creation request in the Dev Hub org with username devhub@example.com:

```shell
sf package version create report --package-create-request-id 08c... --target-dev-hub devhub@example.com
```

