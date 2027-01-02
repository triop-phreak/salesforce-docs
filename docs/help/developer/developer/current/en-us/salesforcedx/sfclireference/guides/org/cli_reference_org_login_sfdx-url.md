---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2532d4b8890e1958cc23f82ddb2df725659f12ff90c4c2af7a7040d33a70bc53
title: org login sfdx-url
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_login_sfdx-url.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_login_sfdx-url.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 183fa67af427ed0aad920bf68cc4d8e55a1539d90da2a718ec6f9ca07b27f724
products:
  - Salesforce Platform
---


# org login sfdx-url

Authorize an org using a Salesforce DX authorization URL stored in a file or through standard input (stdin).

## Description for org login sfdx-url

You use the Salesforce DX (SFDX) authorization URL to authorize Salesforce CLI to connect to a target org. The URL contains the required data to accomplish the authorization, such as the client ID, client secret, and instance URL. You must specify the SFDX authorization URL in this format: "force://&lt;clientId&gt;:&lt;clientSecret&gt;:&lt;refreshToken&gt;@&lt;instanceUrl&gt;". Replace &lt;clientId&gt;, &lt;clientSecret&gt;, &lt;refreshToken&gt;, and &lt;instanceUrl&gt; with the values specific to your target org. For &lt;instanceUrl&gt;, don't include a protocol (such as "https://"). Note that although the SFDX authorization URL starts with "force://", it has nothing to do with the actual authorization. Salesforce CLI always communicates with your org using HTTPS.

To see the SFDX authorization URL for an org, run "org auth show-sfdx-auth-url".

You have three options when creating the authorization file. The easiest option is to redirect the output of the "sf org auth show-sfdx-auth-url --json" command into a file. For example, using an org with alias my-org that you've already authorized:

$ sf org auth show-sfdx-auth-url --target-org my-org --json &gt; authFile.json

The resulting JSON file contains the URL in the "sfdxAuthUrl" property of the "result" object. You can then reference the file when running this command:

$ sf org login sfdx-url --sfdx-url-file authFile.json

NOTE: The SFDX auth URL is only available for orgs authorized with a web-based OAuth flow, and not the JWT bearer flow.

You can also create a JSON file that has a top-level property named sfdxAuthUrl whose value is the authorization URL. Finally, you can create a normal text file that includes just the URL and nothing else.

Alternatively, you can pipe the SFDX authorization URL through standard input by specifying the --sfdx-url-stdin flag.

## Aliases for org login sfdx-url

`force:auth:sfdxurl:store`

`auth:sfdxurl:store`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--alias` | `-a` | **Type:** Value<br><br>Alias for the org. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--set-default` | `-s` | **Type:** Boolean<br><br>Set the authenticated org as the default that all org-related commands run against. |
| `--set-default-dev-hub` | `-d` | **Type:** Boolean<br><br>Set the authenticated org as the default Dev Hub. |
| `--sfdx-url-file` | `-f` | **Type:** Value<br><br>Path to a file that contains the Salesforce DX authorization URL. |
| `--sfdx-url-stdin` | `-u` | **Type:** Value<br><br>Pipe the Salesforce DX authorization URL through standard input (stdin). |

## Examples for org login sfdx-url

Authorize an org using the SFDX authorization URL in the files/authFile.json file:

```shell
sf org login sfdx-url --sfdx-url-file files/authFile.json
```

Similar to previous example, but set the org as your default and give it an alias MyDefaultOrg:

```shell
sf org login sfdx-url --sfdx-url-file files/authFile.json --set-default --alias MyDefaultOrg
```

Pipe the SFDX authorization URL from stdin:

```shell
echo url | sf org login sfdx-url --sfdx-url-stdin
```

