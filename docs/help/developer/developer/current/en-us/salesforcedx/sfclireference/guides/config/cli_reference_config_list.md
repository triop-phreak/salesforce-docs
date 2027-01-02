---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0465bdbe11682963a91f654aa355b34dc756c035e8b58d1a6cd702c1c70ca029
title: config list
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/config/cli_reference_config_list.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_config_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a62b52fed239f629824dd28956b7f47ea860be9d5fe9e2fd6d7eaf36531873c9
products:
  - Salesforce Platform
---


# config list

List the configuration variables that you've previously set.

## Description for config list

A config variable can be global or local, depending on whether you used the --global flag when you set it. Local config variables apply only to the current project and override global config variables, which apply to all projects. You can set all config variables as environment variables. Environment variables override their equivalent local and global config variables.

The output of this command takes into account your current context. For example, let's say you run this command from a Salesforce DX project in which you've locally set the "target-org" config variable. The command displays the local value, even if you've also set "target-org" globally. If you haven't set the config variable locally, then the global value is displayed, if set. If you set the SF_TARGET_ORG environment variable, it's displayed as such and overrides any locally or globally set "target-org" config variable.

For the full list of available configuration variables, see https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_dev_cli_config_values.htm.

## Aliases for config list

`force:config:list`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |

## Examples for config list

List the global and local configuration variables that apply to your current context:

```shell
sf config list
```

