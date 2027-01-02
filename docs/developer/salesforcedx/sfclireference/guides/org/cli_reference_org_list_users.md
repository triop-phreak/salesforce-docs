---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0693ea6353ddfa28c737d33c043818495c962574a48ded6162a30cc6bba02f3
title: org list users
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_list_users.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_list_users.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84cdec2be45333c4aac5835eb38a76ef5fc4ec3012dff23472ff2059f935c19c
products:
  - Salesforce Platform
---


# org list users

List all locally-authenticated users of an org.

## Description for org list users

For scratch orgs, the list includes any users you've created with the "org create user" command; the original scratch org admin user is marked with "(A)". For other orgs, the list includes the users you used to authenticate to the org.

## Aliases for org list users

`force:user:list`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org list users

List the locally-authenticated users of your default org:

```shell
sf org list users
```

List the locally-authenticated users of the specified org:

```shell
sf org list users --target-org me@my.org
```

