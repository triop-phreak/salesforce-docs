---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db11c87458e0eddaf3a112d6e485b38be8efebcd98044b8a793fb65b4b56cb08
title: template generate digital-experience site (Developer Preview)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/template/cli_reference_template_generate_digital-experience_site.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_template_generate_digital-experience_site.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9b418070c4af0fc853b189ed8fe2cd2d27c9663394de38b2c956bcce07a6664
products:
  - Salesforce Platform
---


# template generate digital-experience site (Developer Preview)

Generate an Experience Cloud site.

**note:** This command is available as a developer preview. The command isn't generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands or tools.

## Description for template generate digital-experience site

Creates the metadata of an Experience Cloud site with the specified template, name, and URL path prefix. The output includes all the necessary metadata files, including DigitalExperienceConfig, DigitalExperienceBundle, Network, and CustomSite.

Unlike `sf community create`, which builds the site directly in the org, this command generates only the local metadata.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--admin-email` | `-e` | **Type:** Value<br><br>Email address for the site administrator. Defaults to the username of the currently authenticated user. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--name` | `-n` | **Type:** Value<br>**Required**<br><br>Name of the Experience Cloud site to generate. |
| `--output-dir` | `-d` | **Type:** Value<br><br>Directory to generate the site files in.<br><br>The location can be an absolute path or relative to the current working directory. If not specified, the command reads your sfdx-project.json file and uses the default package directory. When running outside a Salesforce DX project, defaults to the current directory. |
| `--target-org` | `-o` | **Type:** Value<br><br>Username or alias of the target org. |
| `--template-name` | `-t` | **Type:** Value<br>**Required**<br>**Valid Values:** `Build Your Own (LWR)`<br><br>Template to use when generating the site. |
| `--url-path-prefix` | `-p` | **Type:** Value<br><br>URL path prefix for the site; must contain only alphanumeric characters. |

## Examples for template generate digital-experience site

Generate an Experience Cloud site using the Build Your Own (LWR) template. The site is called "mysite" and has the URL path prefix "mysite":

```shell
sf template generate digital-experience site --template-name "Build Your Own (LWR)" --name mysite --url-path-prefix mysite
```

Generate an Experience Cloud site like the last example, but generate the files into the specified output directory:

```shell
sf template generate digital-experience site --template-name "Build Your Own (LWR)" --name mysite --url-path-prefix mysite --output-dir force-app/main/default
```

