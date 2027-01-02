---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4910b141ec4c3521ee7a7859bebb67fedad5d771d67e82fdbdbc9d109a8e5a96
title: org list auth
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_list_auth.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_list_auth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08e558db3bf1fb2ad0c9f14a90da2b5986223a201137d2fa9114272972337af8
products:
  - Salesforce Platform
---


# org list auth

List authorization information about the orgs you created or logged into.

## Description for org list auth

This command uses local authorization information that Salesforce CLI caches when you create a scratch org or log into an org. The command doesn't actually connect to the orgs to verify that they're still active. As a result, this command executes very quickly. If you want to view live information about your authorized orgs, such as their connection status, use the "org list" command.

## Aliases for org list auth

`force:auth:list`

`auth:list`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |

## Examples for org list auth

List local authorization information about your orgs:

```shell
sf org list auth
```

