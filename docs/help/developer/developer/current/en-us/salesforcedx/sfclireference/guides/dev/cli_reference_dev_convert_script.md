---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6d22d033431a6caadd73587ff3caf4d55f3397bd0cebf49d247f54465cbc876
title: dev convert script
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/dev/cli_reference_dev_convert_script.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_dev_convert_script.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2c1660812e9ad543887dfc555877d68338f4a3ce7998744899ca72c798cd6b3
products:
  - Salesforce Platform
---


# dev convert script

Convert a script file that contains deprecated sfdx-style commands to use the new sf-style commands instead.

## Description for dev convert script

Important: Use this command only to get started on the sfdx-&gt;sf script migration. We don't guarantee that the new sf-style command replacements work correctly or as you expect. You must test, and probably update, the new script before putting it into production. We also don't guarantee that the JSON results are the same as before.

This command can convert a large part of your script, but possibly not all. There are some sfdx-style commands that don't have an obvious sf-style equivalent. In this case, this command doesn't replace the sfdx-style command but instead adds a comment to remind you that you must convert it manually. See the Salesforce CLI Command Reference for migration information about each deprecated sfdx-style command: https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference.htm.

This command is interactive; as it scans your script, it prompts you when it finds an sfdx-style command or flag and asks if you want to convert it to the displayed suggestion. The command doesn't update the script file directly; rather, it creates a new file whose name is the original name but with "-converted" appended to it. The script replaces all instances of "sfdx" with "sf". For each prompt you answer "y" to, the command replaces the sfdx-style names with their equivalent sf-style ones. For example, "sfdx force:apex:execute --targetusername myscratch" is replaced with "sf apex run --target-org myscratch".

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--script` | `-s` | **Type:** Value<br>**Required**<br><br>Filepath to the script you want to convert. |

## Examples for dev convert script

Convert the YAML file called "myScript.yml" located in the current directory; the new file that contains the replacements is called "myScript-converted.yml":

```shell
sf dev convert script --script ./myScript.yml
```

