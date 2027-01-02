---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b53bf43c1419a19bb90fa08cbc45349e2d442d2883dd9fa152b17244474355b
title: org auth show-sfdx-auth-url
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_auth_show-sfdx-auth-url.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_auth_show-sfdx-auth-url.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0aafdc15fad055a7731fad04f642c3c9d825b8c1c3953111da2180a790efe82
products:
  - Salesforce Platform
---


# org auth show-sfdx-auth-url

Show the SFDX Auth URL for an org.

## Description for org auth show-sfdx-auth-url

Shows the SFDX Auth URL for an org. This URL is only available for orgs authenticated via a web-based OAuth flow. This command prompts for confirmation before revealing it. Skip confirmation by specifying either the --no-prompt or --json flag.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--no-prompt` | `-p` | **Type:** Boolean<br><br>Skip the security warning and reveal the SFDX Auth URL without confirmation. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org auth show-sfdx-auth-url

Show the SFDX Auth URL for the default org:

```shell
sf org auth show-sfdx-auth-url
```

Show the SFDX Auth URL for an org with alias "my-org":

```shell
sf org auth show-sfdx-auth-url --target-org my-org
```

Show the SFDX Auth URL without the confirmation prompt:

```shell
sf org auth show-sfdx-auth-url --target-org my-org --no-prompt
```

Get the SFDX Auth URL as JSON for use in scripts:

```shell
sf org auth show-sfdx-auth-url --target-org my-org --json
```

