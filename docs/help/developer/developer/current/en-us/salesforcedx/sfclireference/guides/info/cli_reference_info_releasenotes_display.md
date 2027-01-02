---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b0ef1e62eefb77ffbe96cef36c190cf2689968dcddcd9bf2d44b91705cb938c
title: info releasenotes display
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/info/cli_reference_info_releasenotes_display.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_info_releasenotes_display.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d8ca99c312d7930ea89ada140a7635b313103ba730d0e674b8661d410a6d419
products:
  - Salesforce Platform
---


# info releasenotes display

Display Salesforce CLI release notes on the command line.

## Description for info releasenotes display

By default, this command displays release notes for the currently installed CLI version on your computer. Use the --version flag to view release notes for a different release.

## Aliases for info releasenotes display

`whatsnew`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--version` | `-v` | **Type:** Value<br><br>CLI version or tag for which to display release notes. |

## Examples for info releasenotes display

Display release notes for the currently installed CLI version:

```shell
sf info releasenotes display
```

Display release notes for CLI version 7.120.0:

```shell
sf info releasenotes display --version 7.120.0
```

Display release notes for the CLI version that corresponds to a tag (stable, stable-rc, latest, latest-rc, rc):

```shell
sf info releasenotes display --version latest
```

