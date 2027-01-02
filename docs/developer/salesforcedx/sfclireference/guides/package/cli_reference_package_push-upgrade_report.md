---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d8f4a5a0a75cde735f50fbfc92c082482e5616a364223cd0bc5d138b106bb1f
title: package push-upgrade report
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/package/cli_reference_package_push-upgrade_report.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package_push-upgrade_report.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb093e396d0c8525dafea5dacc197ffed842374a840f25cc4a7ec25cbc7d9dbb
products:
  - Salesforce Platform
---


# package push-upgrade report

Retrieve the status of a package push upgrade.

## Description for package push-upgrade report

Specify the request ID for which you want to view details. If applicable, the command displays errors related to the request.

To show all requests in the org, run "sf package pushupgrade list".

## Aliases for package push-upgrade report

`force:package:push-upgrade:report`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--push-request-id` | `-i` | **Type:** Value<br>**Required**<br><br>ID of the package push request (starts with 0DV). This ID is returned after the package push-upgrade schedule command completes successfully. |
| `--target-dev-hub` | `-v` | **Type:** Value<br>**Required**<br><br>Username or alias of the Dev Hub org. Not required if the `target-dev-hub` configuration variable is already set. |

## Examples for package push-upgrade report

Retrieve details about the package push upgrade with the specified ID; uses your default Dev Hub org:

```shell
sf package push-upgrade report --push-request-id 0DV...
```

Retrieve details about the specified package push request in the Dev Hub org with username devhub@example.com:

```shell
sf package push-upgrade report --push-request-id 0DV... --target-dev-hub devhub@example.com
```

