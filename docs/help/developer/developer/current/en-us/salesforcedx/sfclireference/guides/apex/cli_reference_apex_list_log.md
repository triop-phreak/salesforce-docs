---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca5ec3f8ca832ddcc95d09dcd88c46cd5dd6c07b40a0d91a7294a070a72e01b3
title: apex list log
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/apex/cli_reference_apex_list_log.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_apex_list_log.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6c4654096e0c83daae1cf7bc211a374a30678b0a78193e8a7d063d2b9ab9a88
products:
  - Salesforce Platform
---


# apex list log

Display a list of IDs and general information about debug logs.

## Description for apex list log

Run this command in a project to list the IDs and general information for all debug logs in your default org.

To fetch a specific log from your org, obtain the ID from this command's output, then run the “sf apex log get” command.

## Aliases for apex list log

`force:apex:log:list`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for apex list log

List the IDs and information about the debug logs in your default org:

```shell
sf apex list log
```

Similar to previous example, but use the org with the specified username:

```shell
sf apex list log --target-org me@my.org
```

