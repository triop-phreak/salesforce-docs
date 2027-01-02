---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0457176ad580145b29b12068f4841d973a389430d9fb5152ec09d6ec9a41561
title: package uninstall report
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/package/cli_reference_package_uninstall_report.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package_uninstall_report.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35ae7fca19a575a32ce28a65bd729d1e484292edbe145324d15f22fbdea93e64
products:
  - Salesforce Platform
---


# package uninstall report

Retrieve the status of a package uninstall request.

## Aliases for package uninstall report

`force:package:uninstall:report`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--request-id` | `-i` | **Type:** Value<br>**Required**<br><br>ID of the package uninstall request you want to check; starts with 06y. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for package uninstall report

Retrieve the status of a package uninstall in your default org using the specified request ID:

```shell
sf package uninstall report --request-id 06y...
```

Similar to previous example, but use the org with username me@example.com:

```shell
sf package uninstall report --request-id 06y... --target-org me@example.com
```

