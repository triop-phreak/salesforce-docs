---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e763267be922fb1d236a4663b48b528e64319cb6c944cb1c79f377ee3585d942
title: template generate lightning event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/template/cli_reference_template_generate_lightning_event.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_template_generate_lightning_event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 716ff47c8a442760e893371b5fc09cf005ffc3763591591f019b1ac8154f2a84
products:
  - Salesforce Platform
---


# template generate lightning event

Generate a Lightning Event.

## Description for template generate lightning event

Generates a Lightning Event bundle in the specified directory or the current working directory. The bundle consists of multiple files in a folder with the designated name.

## Aliases for template generate lightning event

`force:lightning:event:create`

`lightning:generate:event`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--name` | `-n` | **Type:** Value<br>**Required**<br><br>Name of the generated Lightning Event.<br><br>The name can be up to 40 characters and must start with a letter. |
| `--output-dir` | `-d` | **Type:** Value<br>**Default value:** `.`<br><br>Directory for saving the created files.<br><br>The location can be an absolute path or relative to the current working directory. The default is the current directory. |
| `--template` | `-t` | **Type:** Value<br>**Valid Values:** `DefaultLightningEvt`<br>**Default value:** `DefaultLightningEvt`<br><br>Template to use for file creation.<br><br>Supplied parameter values or default values are filled into a copy of the template. For Lightning Web Components, if this flag isn't specified, the CLI command automatically selects the template based on the "defaultLwcLanguage" field in the DX project's "sfdx-project.json" file. |

## Examples for template generate lightning event

Generate the metadata files for a Lightning event bundle called "myevent" in the current directory:

```shell
sf template generate lightning event --name myevent
```

Similar to previous example, but generate the files in the "force-app/main/default/aura" directory:

```shell
sf template generate lightning event --name myevent --output-dir force-app/main/default/aura
```

