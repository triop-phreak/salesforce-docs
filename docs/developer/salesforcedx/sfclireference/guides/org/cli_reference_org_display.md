---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee781659748b0eae294892e4e435a8072dd4f6034aff0db750e1109a43c80af3
title: org display
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_display.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_display.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f2ed727fec1e01d194fcf004cfe0b690cc6d62413a89ab506b7296cf9d1fd40
products:
  - Salesforce Platform
---


# org display

Display information about an org.

## Description for org display

Output includes your access token, client Id, connected status, org ID, instance URL, username, and alias, if applicable.

Use --verbose to include the SFDX auth URL. WARNING: The SFDX auth URL contains sensitive information, such as a refresh token that can be used to access an org. Don't share or distribute this URL or token.

Including --verbose displays the sfdxAuthUrl property only if you authenticated to the org using "org login web" (not "org login jwt").

## Aliases for org display

`force:org:display`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--verbose` | N/A | **Type:** Boolean<br><br>Display the sfdxAuthUrl property. |

## Examples for org display

Display information about your default org:

```shell
sf org display
```

Display information, including the sfdxAuthUrl property, about the org with alias TestOrg1:

```shell
sf org display --target-org TestOrg1 --verbose
```

