---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0332310dd532bd1dd985f608b68dc056803e31d7ae92b10cd529387045ea3cc4
title: org delete sandbox
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_delete_sandbox.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_delete_sandbox.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25352881ae81d26ebed0127de7c86724ea4f6da84cd10f1d4d12829a72702421
products:
  - Salesforce Platform
---


# org delete sandbox

Delete a sandbox.

## Description for org delete sandbox

Salesforce CLI marks the org for deletion in the production org that contains the sandbox licenses and then deletes all local references to the org from your computer.

Specify a sandbox with either the username you used when you logged into it, or the alias you gave the sandbox when you created it. Run "sf org list" to view all your orgs, including sandboxes, and their aliases.

Both the sandbox and the associated production org must already be authenticated with the CLI to successfully delete the sandbox.

## Aliases for org delete sandbox

`env:delete:sandbox`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--no-prompt` | `-p` | **Type:** Boolean<br><br>Don't prompt the user to confirm the deletion. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org delete sandbox

Delete a sandbox with alias my-sandbox:

```shell
sf org delete sandbox --target-org my-sandbox
```

Specify a username instead of an alias:

```shell
sf org delete sandbox --target-org myusername@example.com.qa
```

Delete the sandbox without prompting to confirm:

```shell
sf org delete sandbox --target-org my-sandbox --no-prompt
```

