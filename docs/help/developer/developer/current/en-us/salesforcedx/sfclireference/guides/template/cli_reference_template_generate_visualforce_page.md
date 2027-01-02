---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20528ffc507cfd9c7585e9304ee09411f651734ed9f860d853944e1f3514722f
title: template generate visualforce page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/template/cli_reference_template_generate_visualforce_page.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_template_generate_visualforce_page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc6bca08c147be9d3d041166ebd43f67f24dc3f7a76455dc5b581b3373310253
products:
  - Salesforce Platform
---


# template generate visualforce page

Generate a Visualforce Page.

## Description for template generate visualforce page

The command generates the .Page file and associated metadata file in the specified directory or the current working directory by default.

## Aliases for template generate visualforce page

`force:visualforce:page:create`

`visualforce:generate:page`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--label` | `-l` | **Type:** Value<br>**Required**<br><br>Visualforce Page label. |
| `--name` | `-n` | **Type:** Value<br>**Required**<br><br>Name of the generated Visualforce Page.<br><br>The name can be up to 40 characters and must start with a letter. |
| `--output-dir` | `-d` | **Type:** Value<br>**Default value:** `.`<br><br>Directory for saving the created files.<br><br>The location can be an absolute path or relative to the current working directory. The default is the current directory. |

## Examples for template generate visualforce page

Generate the metadata files for a Visualforce page in the current directory:

```shell
sf template generate visualforce page --name mypage --label mylabel
```

Similar to previous example, but generate the files in the directory "force-app/main/default/pages":

```shell
sf template generate visualforce page --name mypage --label mylabel --output-dir pages
```

