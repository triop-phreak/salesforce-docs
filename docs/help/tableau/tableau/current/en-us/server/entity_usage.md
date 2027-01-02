---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c3e84e08abac70e3a8231f36c76b22da21056f2cc0164dcb7c786a34a56f352
title: shareProductUsageDataSettings Entity
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/entity_usage.md
canonical_url: https://help.tableau.com/current/server/en-us/entity_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73d89d323618b146a425267d63a085926d33d570aeafd2aa1acd5384aa7f55f5
description: Reference for the shareProductUsageDataSettings entity to control product usage data sharing.
---
[Skip to main content](#main-content)

# shareProductUsageDataSettings Entity

Before you configure this entity, see [Product usage data](https://help.tableau.com/current/server/en-us/config_general.htm#product_data) to better understand the behavioral and usage data that Tableau collects. (Your confidential database values are never included.)

Use the configuration file template below to create a json file. After you have filled in the options with the appropriate values, pass the json file and apply settings with the following commands:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behavior. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/current/server/en-us/cli_pending-changes.htm#pending-changes-apply).

## Configuration template

Use this template to configure product usage data settings.

**Important:** All entity options are case sensitive.

For more explanation about configuration files, entities, and keys see [Configuration File Example](https://help.tableau.com/current/server/en-us/config_file_example.htm).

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