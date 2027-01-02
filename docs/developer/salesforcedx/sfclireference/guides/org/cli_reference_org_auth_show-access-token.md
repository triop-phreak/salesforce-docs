---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d42dd5223471a8a74df3994e73d4e10967bc3a6014d350aec5ac2eaf4e9d46b3
title: org auth show-access-token
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_auth_show-access-token.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_auth_show-access-token.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c4dda7f955b459d8a3a9e4847d043692e2e364e7e431faec98ab6932cd41505
products:
  - Salesforce Platform
---


# org auth show-access-token

Show the current access token for an org.

## Description for org auth show-access-token

Because access tokens are sensitive credentials that grant full access to an org, this command prompts for confirmation before revealing the token. Skip confirmation by specifying either the --no-prompt or --json flag.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--no-prompt` | `-p` | **Type:** Boolean<br><br>Skip the security warning and reveal the access token without confirmation. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org auth show-access-token

Show the access token for the default org:

```shell
sf org auth show-access-token
```

Show the access token for an org with alias "my-org":

```shell
sf org auth show-access-token --target-org my-org
```

Show the access token without the confirmation prompt:

```shell
sf org auth show-access-token --target-org my-org --no-prompt
```

Get the access token as JSON for use in scripts:

```shell
sf org auth show-access-token --target-org my-org --json
```

