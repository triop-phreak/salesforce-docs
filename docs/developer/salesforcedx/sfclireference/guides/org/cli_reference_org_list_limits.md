---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 582ed1ae96b61b0a46b0ed62be189b305a99ed2a18681322f7d0e80700835c2c
title: org list limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_list_limits.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_list_limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3974863db609e0319ef3b495b72a9b4ecbadedf65077559d6a3a8d1915ae8910
products:
  - Salesforce Platform
---


# org list limits

Display information about limits in your org.

## Description for org list limits

For each limit, this command returns the maximum allocation and the remaining allocation based on usage. See this topic for a description of each limit: https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_limits.htm.

## Aliases for org list limits

`force:limits:api:display`

`limits:api:display`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org list limits

Display limits in your default org:

```shell
sf org list limits
```

Display limits in the org with alias "my-scratch-org":

```shell
sf org list limits --target-org my-scratch-org
```

