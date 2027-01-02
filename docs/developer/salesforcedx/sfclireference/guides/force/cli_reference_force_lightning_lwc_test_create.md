---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c632bef102567d8639746246e8450ff060b2ebd421d8c45cd3846ca99b8cfc2
title: force lightning lwc test create
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/force/cli_reference_force_lightning_lwc_test_create.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_force_lightning_lwc_test_create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7145cc3d4171ec560a1e5e61f293fabb9c2f6ec0e30489eec3aa60373568ea6e
products:
  - Salesforce Platform
---


# force lightning lwc test create

## Description for force lightning lwc test create

creates a Lightning web component test file with boilerplate code inside a __tests__ directory.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--filepath` | `-f` | **Type:** Value<br>**Required**<br><br>path to Lightning web component .js file to create a test for |
| `--json` | N/A | **Type:** Boolean<br><br>format output as json |
| `--loglevel` | N/A | **Type:** Value<br>**Valid Values:** `trace`, `debug`, `info`, `warn`, `error`, `fatal`, `TRACE`, `DEBUG`, `INFO`, `WARN`, `ERROR`, `FATAL`<br>**Default value:** `warn`<br><br>logging level for this command invocation |

## Examples for force lightning lwc test create

```shell
sfdx force:lightning:lwc:test:create -f force-app/main/default/lwc/myButton/myButton.js
```

