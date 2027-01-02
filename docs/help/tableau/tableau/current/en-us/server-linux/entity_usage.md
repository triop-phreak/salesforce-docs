---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9413dc939d5f4f27c27191272fd37221b99558ea7a73a15d072013aafaed5e50
title: shareProductUsageDataSettings Entity
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/entity_usage.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/entity_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ce4ce5ea961bf7117825364353e02de93894cd48b468fdd9a66ff0224f54653
description: Reference for the shareProductUsageDataSettings entity to control product usage data sharing.
---
[Skip to main content](#main-content)

# shareProductUsageDataSettings Entity

Before you configure this entity, see [Product usage data](https://help.tableau.com/current/server-linux/en-us/config_general.htm#product_data) to better understand the behavioral and usage data that Tableau collects. (Your confidential database values are never included.)

Use the configuration file template below to create a json file. After you have filled in the options with the appropriate values, pass the json file and apply settings with the following commands:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behavior. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/current/server-linux/en-us/cli_pending-changes.htm#pending-changes-apply).

## Configuration template

Use this template to configure product usage data settings.

**Important:** All entity options are case sensitive.

For more explanation about configuration files, entities, and keys see [Configuration File Example](https://help.tableau.com/current/server-linux/en-us/config_file_example.htm).

{
  "configEntities": {
	"shareProductUsageDataSettings": {
		"\_type": "shareProductUsageDataSettingsType",
		"enabled": "true"
        }
     }			
 }

## Configuration file reference

The following list includes all of the options that can be included with the `"shareProductUsageDataSettings"` entity set:

\_type

Required value: `shareProductUsageDataSettingsType`

enabled

Options: `true` or `false`

The default, `true`, shares product usage data from your server with Tableau.