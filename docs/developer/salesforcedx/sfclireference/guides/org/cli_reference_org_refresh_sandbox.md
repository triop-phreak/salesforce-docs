---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e9b5e5d72f769563e83e1142b8df29b307075e0ae3cee4875291862fa33cb86
title: org refresh sandbox
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_refresh_sandbox.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_refresh_sandbox.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03d0f45d7a666a51e2eda7137d7ce6aa1d2b4122aa33121e36142655986d9617
products:
  - Salesforce Platform
---


# org refresh sandbox

Refresh a sandbox org using the sandbox name.

## Description for org refresh sandbox

Refreshing a sandbox copies the metadata, and optionally data, from your source org to the refreshed sandbox org. You can optionally specify a definition file if you want to change the configuration of the refreshed sandbox, such as its license type or template ID. You can also use the --source-id or --source-sandbox-name flags to change the refreshed sandbox org's original source org to a new org; in this case, the refreshed sandbox org's metadata is updated with the new source org's metadata.

You're not allowed to change the sandbox name when you refresh it with this command. If you want to change the sandbox name, first delete it with the "org delete sandbox" command. And then recreate it with the "org create sandbox" command and give it a new name.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--async` | N/A | **Type:** Boolean<br><br>Request the sandbox refresh, but don't wait for it to complete.<br><br>The command immediately displays the job ID and returns control of the terminal to you. This way, you can continue to use the CLI. To check the status of the sandbox refresh, run "sf org resume sandbox". |
| `--definition-file` | `-f` | **Type:** Value<br><br>Path to a sandbox definition file for overriding its configuration when you refresh it.<br><br>The sandbox definition file is a blueprint for the sandbox; use the file to change the sandbox configuration during a refresh. If you don't want to change the sandbox configuration when you refresh it, then simply use the --name flag to specify the sandbox and don't use this flag. See &lt;https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_sandbox_definition.htm&gt; for all the options you can specify in the definition file. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--name` | `-n` | **Type:** Value<br><br>Name of the existing sandbox org in your production org that you want to refresh. |
| `--no-auto-activate` | N/A | **Type:** Boolean<br><br>Disable auto-activation of the sandbox after a successful refresh.<br><br>By default, a sandbox auto-activates after a refresh. Use this flag to control sandbox activation manually. |
| `--no-prompt` | N/A | **Type:** Boolean<br><br>Don't prompt for confirmation about the sandbox refresh. |
| `--poll-interval` | `-i` | **Type:** Value<br>**Default value:** `30 seconds`<br><br>Number of seconds to wait between status polling requests. |
| `--source-id` | N/A | **Type:** Value<br><br>ID of the sandbox org that becomes the new source org for the refreshed sandbox.<br><br>The value of --source-id must be an existing sandbox. The new source sandbox, and the refreshed sandbox specified with the --name flag, must both be associated with the production org (--target-org) that contains the sandbox licenses.<br><br>You can specify either --source-id or --source-sandbox-name when refreshing an existing sandbox, but not both. |
| `--source-sandbox-name` | N/A | **Type:** Value<br><br>Name of the sandbox org that becomes the new source org for the refreshed sandbox.<br><br>The value of --source-sandbox-name must be an existing sandbox. The new source sandbox, and the refreshed sandbox specified with the --name flag, must both be associated with the production org (--target-org) that contains the sandbox licenses.<br><br>You can specify either --source-sandbox-name or --source-id when refreshing an existing sandbox, but not both. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the production org that contains the sandbox license. |
| `--wait` | `-w` | **Type:** Value<br>**Default value:** `30 minutes`<br><br>Number of minutes to poll for sandbox refresh status.<br><br>If the command continues to run after the wait period, the CLI returns control of the terminal to you and displays the "sf org resume sandbox" command for you run to check the status of the refresh. The displayed command includes the job ID for the running sandbox refresh. |

## Examples for org refresh sandbox

Refresh the sandbox named "devSbx1". The production org that contains the sandbox license has the alias "prodOrg".

```shell
sf org refresh sandbox --name devSbx1 --target-org prodOrg
```

Refresh the sandbox named "devSbx2", and override the configuration of the refreshed sandbox with the properties in the specified defintion file. The default target org is the production org, so you don't need to specify the `--target-org` flag in this case.

```shell
sf org refresh sandbox --name devSbx2 --definition-file devSbx2-config.json
```

Refresh the sandbox using the name defined in the definition file. The production org that contains the sandbox license has the alias "prodOrg".

```shell
sf org refresh sandbox --definition-file devSbx3-config.json --target-org prodOrg
```

Refresh the sandbox named "devSbx2" by changing its original source org to be a sandbox called "devSbx3":

```shell
sf org refresh sandbox --name devSbx2 --source-sandbox-name devSbx3 --target-org prodOrg
```

