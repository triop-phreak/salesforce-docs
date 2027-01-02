---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7eedec88245524d485cd127b0cf2ae142de2d0405d5e9277d0bd590e075cca0
title: org display user
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_display_user.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_display_user.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7885c0e7b9ce6a00582822cabe1c0f5fb508e26e2f3f09d288e010793bdb1e5a
products:
  - Salesforce Platform
---


# org display user

Display information about a Salesforce user.

## Description for org display user

Output includes the profile name, org ID, instance URL, login URL, and alias if applicable. The displayed alias is local and different from the Alias field of the User sObject record of the new user, which you set in the Setup UI.

## Aliases for org display user

`force:user:display`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org display user

Display information about the admin user of your default scratch org:

```shell
sf org display user
```

Display information about the specified user and output in JSON format:

```shell
sf org display user --target-org me@my.org --json
```

