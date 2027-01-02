---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84c73fb60cde61daf19e415d176f152d60023f47d4fa7b2da309ca1a01463e2c
title: package install report
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/package/cli_reference_package_install_report.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package_install_report.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6801891f8edf60247dfd3484b9b0e420f03fa862a25d716ed46253b7b9fa7e8
products:
  - Salesforce Platform
---


# package install report

Retrieve the status of a package installation request.

## Aliases for package install report

`force:package:install:report`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--request-id` | `-i` | **Type:** Value<br>**Required**<br><br>ID of the package install request you want to check; starts with 0Hf. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for package install report

Retrieve the status of a package installation request with the specified ID on your default org:

```shell
sf package install report --request-id 0Hf...
```

Similar to previous example, except use the org with username me@example.com:

```shell
sf package install report --request-id 0Hf... --target-org me@example.com
```

