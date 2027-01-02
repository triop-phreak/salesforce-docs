---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23c81645693e27cb973575b7f1e44cb80e2925c571d199933d8aec70272685e7
title: community list template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/community/cli_reference_community_list_template.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_community_list_template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdd76b9031d01ad298c562b9950366180bbdea81319eb24efe0ff9d9b6459486
products:
  - Salesforce Platform
---


# community list template

Retrieve the list of templates available in your org.

## Description for community list template

See 'Which Experience Cloud Template Should I Use?' (https://help.salesforce.com/s/articleView?id=sf.siteforce_commtemp_intro.htm&type=5) in Salesforce Help for more information about the different template types available for Experience Cloud.

## Aliases for community list template

`force:community:template:list`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for community list template

Retrieve the template list from an org with alias my-scratch-org:

```shell
sf community list template --target-org my-scratch-org
```

