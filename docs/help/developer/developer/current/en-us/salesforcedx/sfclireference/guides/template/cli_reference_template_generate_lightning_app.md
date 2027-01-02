---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33b79f754c01a50d8daef858b505d4f49659ddac531f300baee82bba3e4c76bc
title: template generate lightning app
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/template/cli_reference_template_generate_lightning_app.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_template_generate_lightning_app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3064c424581778223e87b2f7224a2731d1220e98b0f22c25e07958b0a2f9383a
products:
  - Salesforce Platform
---


# template generate lightning app

Generate a Lightning App.

## Description for template generate lightning app

Generates a Lightning App bundle in the specified directory or the current working directory. The bundle consists of multiple files in a folder with the designated name.

## Aliases for template generate lightning app

`force:lightning:app:create`

`lightning:generate:app`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--name` | `-n` | **Type:** Value<br>**Required**<br><br>Name of the generated Lightning App.<br><br>The name can be up to 40 characters and must start with a letter. |
| `--output-dir` | `-d` | **Type:** Value<br>**Default value:** `.`<br><br>Directory for saving the created files.<br><br>The location can be an absolute path or relative to the current working directory. The default is the current directory. |
| `--template` | `-t` | **Type:** Value<br>**Valid Values:** `DefaultLightningApp`<br>**Default value:** `DefaultLightningApp`<br><br>Template to use for file creation.<br><br>Supplied parameter values or default values are filled into a copy of the template. For Lightning Web Components, if this flag isn't specified, the CLI command automatically selects the template based on the "defaultLwcLanguage" field in the DX project's "sfdx-project.json" file. |

## Examples for template generate lightning app

Generate the metadata files for a Lightning app bundle called "myapp" in the current directory:

```shell
sf template generate lightning app --name myapp
```

Similar to the previous example, but generate the files in the "force-app/main/default/aura" directory:

```shell
sf template generate lightning app --name myapp --output-dir force-app/main/default/aura
```

