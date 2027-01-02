---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15751beb0e0daf41e8e931f18b4e445001060fdefefb34e850f3fed1a96f5cf2
title: config unset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/config/cli_reference_config_unset.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_config_unset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc9da403243b5f26fd143b8501bb1c389acc80980b93649895a7076de1379f12
products:
  - Salesforce Platform
---


# config unset

Unset local or global configuration variables.

## Description for config unset

Local configuration variables apply only to your current project. Global configuration variables apply in any Salesforce DX project.

For the full list of available configuration variables, see https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_dev_cli_config_values.htm.

## Aliases for config unset

`force:config:unset`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--global` | `-g` | **Type:** Boolean<br><br>Unset the configuration variables globally. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |

## Examples for config unset

Unset the local "target-org" configuration variable:

```shell
sf config unset target-org
```

Unset multiple configuration variables globally:

```shell
sf config unset target-org api-version --global
```

