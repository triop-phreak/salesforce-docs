---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73c83e5b24239221ccb83be2bfb4fd144114cf37a2cd48caccea8a5d24626f71
title: template generate lightning interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/template/cli_reference_template_generate_lightning_interface.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_template_generate_lightning_interface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9efb0dd8bb25a6d87f941ec5b707bb3d9cc2c7d5a39c2d8bf50b0a31a867e4f5
products:
  - Salesforce Platform
---


# template generate lightning interface

Generate a Lightning Interface.

## Description for template generate lightning interface

Generates a Lightning Interface bundle in the specified directory or the current working directory. The bundle consists of multiple files in a folder with the designated name.

## Aliases for template generate lightning interface

`force:lightning:interface:create`

`lightning:generate:interface`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--name` | `-n` | **Type:** Value<br>**Required**<br><br>Name of the generated Lightning Interface.<br><br>The name can be up to 40 characters and must start with a letter. |
| `--output-dir` | `-d` | **Type:** Value<br>**Default value:** `.`<br><br>Directory for saving the created files.<br><br>The location can be an absolute path or relative to the current working directory. The default is the current directory. |
| `--template` | `-t` | **Type:** Value<br>**Valid Values:** `DefaultLightningIntf`<br>**Default value:** `DefaultLightningIntf`<br><br>Template to use for file creation.<br><br>Supplied parameter values or default values are filled into a copy of the template. For Lightning Web Components, if this flag isn't specified, the CLI command automatically selects the template based on the "defaultLwcLanguage" field in the DX project's "sfdx-project.json" file. |

## Examples for template generate lightning interface

Generate the metadata files for a Lightning interface bundle called "myinterface" in the current directory:

```shell
sf template generate lightning interface --name myinterface
```

Similar to the previous example but generate the files in the "force-app/main/default/aura" directory:

```shell
sf template generate lightning interface --name myinterface --output-dir force-app/main/default/aura
```

