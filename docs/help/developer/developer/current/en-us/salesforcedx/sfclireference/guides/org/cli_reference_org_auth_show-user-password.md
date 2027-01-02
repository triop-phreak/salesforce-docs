---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c21c629456a672feac2e171b96aa42d686e4eea4084f22c92778b151fd252506
title: org auth show-user-password
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_auth_show-user-password.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_auth_show-user-password.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb5fa269e96e9fea3b87081413a51dec7354db2f1880ce40befc71d5c7c70fc2
products:
  - Salesforce Platform
---


# org auth show-user-password

Show the stored password for an org's user.

## Description for org auth show-user-password

This command shows only passwords that were generated locally in your DX project with either the "org generate password" or "org create user" CLI command. If you generated a password for a user in Setup in your org, you can't show it with this command.

Because passwords are sensitive credentials, this command prompts for confirmation before revealing it. Skip confirmation by specifying either the --no-prompt or --json flag.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--no-prompt` | `-p` | **Type:** Boolean<br><br>Skip the security warning and reveal the password without confirmation. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org auth show-user-password

Show the password for the default org's user:

```shell
sf org auth show-user-password
```

Show the password for an org with alias "my-org":

```shell
sf org auth show-user-password --target-org my-org
```

Show the password without the confirmation prompt:

```shell
sf org auth show-user-password --target-org my-org --no-prompt
```

Get the password as JSON for use in scripts:

```shell
sf org auth show-user-password --target-org my-org --json
```

