---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b305f46205221b4d5511ac2b8732ffbebdfc35724b15c898c07b1f6be3d1131
title: org assign permset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_assign_permset.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_assign_permset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ff3b1c2a1c6bbaa529c0e1094f0a1f8ac656492d48615d191ede036d31472eb
products:
  - Salesforce Platform
---


# org assign permset

Assign a permission set to one or more org users.

## Description for org assign permset

To specify an alias for the --target-org or --on-behalf-of flags, use the CLI username alias, such as the one you set with the "alias set" command. Don't use the value of the Alias field of the User Salesforce object for the org user.

To assign multiple permission sets, either set multiple --name flags or a single --name flag with multiple names separated by spaces. Enclose names that contain spaces in one set of double quotes. The same syntax applies to --on-behalf-of.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--name` | `-n` | **Type:** Value<br>**Required**<br><br>Permission set to assign. |
| `--on-behalf-of` | `-b` | **Type:** Value<br><br>Username or alias to assign the permission set to. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org assign permset

Assign two permission sets called DreamHouse and CloudHouse to original admin user of your default org:

```shell
sf org assign permset --name DreamHouse --name CloudHouse
```

Assign the Dreamhouse permission set to the original admin user of the org with alias "my-scratch":

```shell
sf org assign permset --name DreamHouse --target-org my-scratch
```

Assign the Dreamhouse permission set to the specified list of users of your default org:

```shell
sf org assign permset --name DreamHouse --on-behalf-of user1@my.org --on-behalf-of user2 --on-behalf-of user
```

