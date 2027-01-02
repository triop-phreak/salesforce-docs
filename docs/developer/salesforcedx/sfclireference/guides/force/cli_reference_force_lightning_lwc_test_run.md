---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8117894aa560eaf0eac27379a084b02bca5f94ef3dbdbcef2fe82ab4e6926f95
title: force lightning lwc test run
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/force/cli_reference_force_lightning_lwc_test_run.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_force_lightning_lwc_test_run.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 574dfc56658de0af923db167805377a4d85e39fc71da5e4b313a268f9c15d480
products:
  - Salesforce Platform
---


# force lightning lwc test run

## Description for force lightning lwc test run

invokes Lightning Web Components Jest unit tests.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--debug` | `-d` | **Type:** Boolean<br><br>run tests in debug mode |
| `--json` | N/A | **Type:** Boolean<br><br>format output as json |
| `--loglevel` | N/A | **Type:** Value<br>**Valid Values:** `trace`, `debug`, `info`, `warn`, `error`, `fatal`, `TRACE`, `DEBUG`, `INFO`, `WARN`, `ERROR`, `FATAL`<br>**Default value:** `warn`<br><br>logging level for this command invocation |
| `--watch` | N/A | **Type:** Boolean<br><br>run tests in watch mode |

## Examples for force lightning lwc test run

```shell
sfdx force:lightning:lwc:test:run
```

```shell
sfdx force:lightning:lwc:test:run -w
```

