---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2962fd8f9be550eb6b97733b76cd05b7eb6e11cde3da3c90ffef1674ea05f92
title: org disable tracking
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_disable_tracking.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_disable_tracking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d04b744e9edb51e321cfebcfb82a113c22d0cb6f231e9f3bd7e9174e1d63ab9
products:
  - Salesforce Platform
---


# org disable tracking

Prevent Salesforce CLI from tracking changes in your source files between your project and an org.

## Description for org disable tracking

Disabling source tracking has no direct effect on the org, it affects only your local environment. Specifically, Salesforce CLI stores the setting in the org's local configuration file so that no source tracking operations are executed when working with the org.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for org disable tracking

Disable source tracking for an org with alias "myscratch":

```shell
sf org disable tracking --target-org myscratch
```

Disable source tracking for an org using a username:

```shell
sf org disable tracking --target-org you@example.com
```

Disable source tracking for your default org:

```shell
sf org disable tracking
```

