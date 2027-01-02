---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 563236f6c12148f09414b73c7b8bbcbdfcfd1a6ae0d8e97dc69c005bdd3abd9f
title: template generate analytics template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/template/cli_reference_template_generate_analytics_template.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_template_generate_analytics_template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5d028788096bf29f6ce7a4d18e3104edff6c9f2e4999d7cff12b696aa691756
products:
  - Salesforce Platform
---


# template generate analytics template

Generate a simple Analytics template.

## Description for template generate analytics template

The metadata files associated with the Analytics template must be contained in a parent directory called "waveTemplates" in your package directory. Either run this command from an existing directory of this name, or use the --output-dir flag to generate one or point to an existing one.

## Aliases for template generate analytics template

`force:analytics:template:create`

`analytics generate template`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--name` | `-n` | **Type:** Value<br>**Required**<br><br>Name of the Analytics template. |
| `--output-dir` | `-d` | **Type:** Value<br>**Default value:** `.`<br><br>Directory for saving the created files.<br><br>The location can be an absolute path or relative to the current working directory. The default is the current directory. |

## Examples for template generate analytics template

Generate the metadata files for a simple Analytics template file called myTemplate in the force-app/main/default/waveTemplates directory:

```shell
sf template generate analytics template --name myTemplate --output-dir force-app/main/default/waveTemplates
```

