---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 649b8479cc9e7549044d9a821a7c4b199ab35d096a5d1bc3fbb42ec7d96a7ec4
title: org enable tracking
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_enable_tracking.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_enable_tracking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcf3ca3610ee83a2696c83794cf34b822c696c0853655d447b5596a15e543fa4
products:
  - Salesforce Platform
---


# org enable tracking

Allow Salesforce CLI to track changes in your source files between your project and an org.

## Description for org enable tracking

Enabling source tracking has no direct effect on the org, it affects only your local environment. Specifically, Salesforce CLI stores the setting in the org's local configuration file so that source tracking operations are executed when working with the org.

This command throws an error if the org doesn't support tracking. Examples of orgs that don't support source tracking include Developer Edition orgs, production orgs, Partial Copy sandboxes, and Full sandboxes.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org enable tracking

Enable source tracking for an org with alias "myscratch":

```shell
sf org enable tracking --target-org myscratch
```

Enable source tracking for an org using a username:

```shell
sf org enable tracking --target-org you@example.com
```

Enable source tracking for your default org:

```shell
sf org enable tracking
```

