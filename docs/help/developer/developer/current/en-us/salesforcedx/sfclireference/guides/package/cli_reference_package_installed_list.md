---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85274d5a175955f8af98419449eb859e60dc96b8e10cdaa1f29b48708ef52bc0
title: package installed list
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/package/cli_reference_package_installed_list.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package_installed_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f001c5e98e1ebb013d08d7d4b0158ec539b060fea941c0289d81f9579888429
products:
  - Salesforce Platform
---


# package installed list

List the org’s installed packages.

## Aliases for package installed list

`force:package:installed:list`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for package installed list

List the installed packages in your default org:

```shell
sf package installed list
```

List the installed packages in the org with username me@example.com:

```shell
sf package installed list --target-org me@example.com
```

