---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12b7c92b24ba61188ae1de72ea1911edfc3f6ad908cb59ad4a0721b0a0938859
title: org open authoring-bundle (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_open_authoring-bundle.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_open_authoring-bundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00c6424d7d312b39a4a6f43d8eae88b558db2222369567ecb92112bd8af63ecc
products:
  - Salesforce Platform
---


# org open authoring-bundle (Deprecated)

Open your org in Agentforce Studio, specifically in the list view showing the list of agents.

**note:** The command `org open authoring-bundle` has been deprecated.

## Description for org open authoring-bundle

The list view shows the agents in your org that are implemented with Agent Script and an authoring bundle. Click on an agent name to open it in Agentforce Builder in a new browser window.

To generate the URL but not launch it in your browser, specify --url-only.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--browser` | `-b` | **Type:** Value<br>**Valid Values:** `chrome`, `edge`, `firefox`<br><br>Browser where the org opens. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--private` | N/A | **Type:** Boolean<br><br>Open the org in the default browser using private (incognito) mode. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--url-only` | `-r` | **Type:** Boolean<br><br>Display navigation URL, but don't launch browser. |

## Examples for org open authoring-bundle

Open the agents list view in your default org using your default browser:

```shell
sf org open authoring-bundle
```

Open the agents list view in an incognito window of your default browser:

```shell
sf org open authoring-bundle --private
```

Open the agents list view in an org with alias MyTestOrg1 using the Firefox browser:

```shell
sf org open authoring-bundle --target-org MyTestOrg1 --browser firefox
```

